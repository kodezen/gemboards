<?php

use ZenBoards\Entities\Card;
use ZenBoards\factories\BoardFactory;
use ZenBoards\factories\CardFactory;
use ZenBoards\factories\ProjectFactory;

/**
 * @testdox Dashboard API
 */
class Test_Dashboard_Api extends Zenboards_REST_Api_TestCase {

	public function test_register_routes() {
		$this->_test_register_routes( [
			[
				'endpoint' => 'dashboard/current-week-tasks',
				'methods'  => [ 'GET' ],
			],
			[
				'endpoint' => 'dashboard/stats',
				'methods'  => [ 'GET' ],
			]
		] );
	}

	public function test_blocks_unauthorized_users() {
		$this->_test_blocks_unauthorized_users( [
			[
				'endpoint' => 'dashboard/current-week-tasks',
				'methods'  => [ 'GET' ],
			],
			[
				'endpoint' => 'dashboard/stats',
				'methods'  => [ 'GET' ],
			]
		] );
	}

	public function test_stats_endpoint_with_empty_data() {
		/** @var WP_REST_Server $wp_rest_server */
		global $wp_rest_server;
		$this->create_and_set_admin_user();
		$path     = $this->get_full_endpoint( 'dashboard/stats' );
		$request  = new WP_REST_Request( 'GET', $path );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertInstanceOf( WP_REST_Response::class, $response );
		$this->assertEquals( 200, $response->get_status() );
		$this->assertIsArray( $response->get_data() );
		$this->assertJsonStringEqualsJsonString(
			json_encode( [
				'overview'        => [
					'assigned_count'    => 0,
					'unassigned_count'  => 0,
					'in_progress_count' => 0,
					'completed_count'   => 0,
				],
				'status_overview' => [],
			] ),
			json_encode( $response->get_data() )
		);
	}

	public function test_stats_endpoint_with_proper_data() {
		/** @var WP_REST_Server $wp_rest_server */
		global $wp_rest_server;
		$user_id = $this->create_and_set_admin_user();

		$projects = ProjectFactory::init()->create();
		$project  = reset( $projects );
		$boards   = BoardFactory::init()->with_projects( [ $project->get_id() ] )->create();
		$board    = reset( $boards );

		$assigned_cards     = CardFactory::init()
		                                 ->with_boards( [ $board->get_id() ] )
		                                 ->with_columns(
			                                 array_map( fn( $column ) => $column->get_id(), $board->get_columns() )
		                                 )
		                                 ->with_assignees( [ $user_id ] )
		                                 ->create( 5 );
		$unassigned_cards   = CardFactory::init()
		                                 ->with_boards( [ $board->get_id() ] )
		                                 ->with_columns(
			                                 array_map( fn( $column ) => $column->get_id(), $board->get_columns() )
		                                 )
		                                 ->create( 3 );
		$in_progress_counts = 0;
		$completed_counts   = 0;
		$columns            = [
			'to-do'       => 0,
			'in-progress' => 0,
			'done'        => 0,
		];
		/** @var Card $card */
		foreach ( array_merge( $assigned_cards, $unassigned_cards ) as $card ) {
			$columns[ $card->get_column()->get_slug() ] ++;

			if ( $card->is_completed() ) {
				$completed_counts ++;
				continue;
			}

			$in_progress_counts ++;
		}

		$path     = $this->get_full_endpoint( 'dashboard/stats' );
		$request  = new WP_REST_Request( 'GET', $path );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertInstanceOf( WP_REST_Response::class, $response );
		$this->assertEquals( 200, $response->get_status() );
		$this->assertIsArray( $response->get_data() );
		$this->assertEqualsCanonicalizing(
			[
				'overview'        => (object) [
					'assigned_count'    => 5,
					'unassigned_count'  => 3,
					'in_progress_count' => $in_progress_counts,
					'completed_count'   => $completed_counts,
				],
				'status_overview' => [
					(object) [
						'title'      => 'To Do',
						'slug'       => 'to-do',
						'card_count' => "{$columns['to-do']}",
					],
					(object) [
						'title'      => 'In Progress',
						'slug'       => 'in-progress',
						'card_count' => "{$columns['in-progress']}",
					],
					(object) [
						'title'      => 'Done',
						'slug'       => 'done',
						'card_count' => "{$columns['done']}",
					],
				],
			],
			$response->get_data()
		);
	}
}
