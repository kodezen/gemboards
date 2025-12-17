<?php

use ZenBoards\Entities\Board;

/**
 * @testdox Board API
 */
class Test_Board_Api extends Zenboards_REST_Api_TestCase {

	public function test_register_routes() {
		$this->_test_register_routes( [
			[
				'endpoint' => 'boards',
				'method'   => 'GET',
			],
			[
				'endpoint' => 'boards/(?P<id>\d+)',
				'method'   => 'GET',
				'args'     => [
					'id'           => [
						'type'        => 'integer',
						'required'    => true,
						'description' => __( 'Board ID', 'zenboards' ),
					],
					'search'       => [
						'type'        => 'string',
						'required'    => false,
						'default'     => '',
						'description' => __( 'Search query.', 'zenboards' ),
					],
					'assignee_ids' => [
						'type'        => 'string',
						'required'    => false,
						'description' => __( 'card assignee filter', 'zenboards' ),
					],
					'page'         => [
						'type'        => 'integer',
						'required'    => false,
						'description' => __( 'Current page', 'zenboards' ),
					],
				],
			]
		] );
	}

	public function test_blocks_unauthorized_users() {
		$board = Board::factory()->create();
		$this->_test_blocks_unauthorized_users( [
			[
				'endpoint' => 'boards',
				'method'   => 'GET',
			],
			[
				'endpoint' => "boards/{$board->get_id()}",
				'method'   => 'GET',
			]
		] );
	}

}
