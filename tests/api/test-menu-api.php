<?php

use GemBoards\Entities\Board;
use GemBoards\Entities\Folder;
use GemBoards\Entities\Project;
use GemBoards\Entities\Role;

/**
 * @testdox Menu API
 */
class Test_Menu_Api extends Zenboards_REST_Api_TestCase {

	public function test_register_routes() {
		$this->_test_register_routes( [
			[
				'endpoint' => 'workspace-menu',
				'method'   => 'GET',
			],
			[
				'endpoint' => 'workspace-menu/move-item',
				'method'   => 'POST',
				'args'     => [
					'object_id'          => [
						'type'        => 'integer',
						'required'    => true,
						'description' => __( 'Object ID', 'gemboards' ),
					],
					'target_object_id'   => [
						'type'        => 'integer',
						'required'    => true,
						'description' => __( 'Target Object ID', 'gemboards' ),
					],
					'target_object_type' => [
						'type'        => 'string',
						'required'    => true,
						'enum'        => [ 'project', 'folder' ],
						'description' => __( 'Target Object Type', 'gemboards' ),
					],
				],
			],
		] );
	}

	public function test_blocks_unauthorized_users() {
		$this->_test_blocks_unauthorized_users( [
			[
				'endpoint' => 'workspace-menu',
				'method'   => 'GET',
			],
			[
				'endpoint'    => 'workspace-menu/move-item',
				'method'      => 'POST',
				'body_params' => [
					'object_id'          => 1,
					'target_object_id'   => 1,
					'target_object_type' => 'project',
				]
			],
		] );
	}

	/**
	 * @testdox Empty response for new user.
	 */
	public function test_menu_api_blank_response() {
		global $wp_rest_server;
		Board::factory()->create( 5 );

		$this->create_and_set_subscriber_user();
		$path     = $this->get_full_endpoint( 'workspace-menu' );
		$request  = new WP_REST_Request( 'GET', $path );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertInstanceOf( WP_REST_Response::class, $response );
		$this->assertEquals( 200, $response->get_status() );
		$this->assertIsArray( $response->get_data() );
		$this->assertEmpty( $response->get_data() ?? [] );
	}

	/**
	 * @testdox Full response for admin user.
	 */
	public function test_menu_api_full_response() {
		global $wp_rest_server;
		/** @var Project $first_project */
		$first_project = Project::factory()->create();
		$folder        = Folder::factory()->with( [
			'project_id' => $first_project->get_id(),
		] )->create();
		/** @var Board[] $folder_boards */
		$folder_boards = Board::factory()->with( [
			'project_id' => $first_project->get_id(),
			'folder_id'  => $folder->get_id(),
		] )->create( 2 );
		/** @var Board $first_root_board */
		$first_root_board = Board::factory()->with( [
			'project_id' => $first_project->get_id(),
			'folder_id'  => 0,
		] )->create();

		/** @var Project $second_project */
		$second_project = Project::factory()->create();
		/** @var Board[] $second_project_boards */
		$second_project_boards = Board::factory()->with( [
			'project_id' => $second_project->get_id(),
			'folder_id'  => 0,
		] )->create( 3 );


		$expected_menu = [
			[
				'id'      => $first_project->get_id(),
				'name'    => $first_project->get_title(),
				'slug'    => $first_project->get_slug(),
				'icon'    => $first_project->get_icon(),
				'color'   => $first_project->get_color(),
				'boards'  => [
					[
						'id'    => $first_root_board->get_id(),
						'name'  => $first_root_board->get_title(),
						'type'  => $first_root_board->get_board_type(),
						'color' => $first_root_board->get_icon_color()
					]
				],
				'folders' => array_map( fn( $folder ) => [
					'type'   => 'folder',
					'id'     => $folder->get_id(),
					'name'   => $folder->get_title(),
					'boards' => array_map( fn( $board ) => [
						'id'    => $board->get_id(),
						'name'  => $board->get_title(),
						'type'  => $board->get_board_type(),
						'color' => $board->get_icon_color()
					], $folder_boards ),
				], $first_project->get_folders() )
			],
			[
				'id'     => $second_project->get_id(),
				'name'   => $second_project->get_title(),
				'slug'   => $second_project->get_slug(),
				'icon'   => $second_project->get_icon(),
				'color'  => $second_project->get_color(),
				'boards' => array_map( fn( $board ) => [
					'id'    => $board->get_id(),
					'name'  => $board->get_title(),
					'type'  => $board->get_board_type(),
					'color' => $board->get_icon_color()
				], $second_project_boards )
			]
		];

		$this->create_and_set_admin_user();
		$path     = $this->get_full_endpoint( 'workspace-menu' );
		$request  = new WP_REST_Request( 'GET', $path );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertInstanceOf( WP_REST_Response::class, $response );
		$this->assertEquals( 200, $response->get_status() );
		$this->assertIsArray( $response->get_data() );
		$this->assertNotEmpty( $response->get_data() );
		$this->assertEqualsCanonicalizing(
			$expected_menu,
			$response->get_data()
		);
	}

	/**
	 * @testdox Specific response for general user.
	 */
	public function test_menu_api_specific_response() {
		global $wp_rest_server;
		$user_id = $this->create_and_set_subscriber_user();
		/** @var Project $project */
		$project = Project::factory()->create();
		$role    = new Role();
		$role->set_object_id( $project->get_id() );
		$role->set_user_id( $user_id );
		$role->set_role( 'member' );
		$role->save();
		/** @var Board[] $boards */
		$boards        = Board::factory()->with( [
			'project_id' => $project->get_id(),
			'folder_id'  => 0,
		] )->create( 2 );
		$expected_menu = [
			[
				'id'     => $project->get_id(),
				'name'   => $project->get_title(),
				'slug'   => $project->get_slug(),
				'icon'   => $project->get_icon(),
				'color'  => $project->get_color(),
				'boards' => array_map( fn( $board ) => [
					'id'    => $board->get_id(),
					'name'  => $board->get_title(),
					'type'  => $board->get_board_type(),
					'color' => $board->get_icon_color()
				], $boards )
			]
		];

		/** @var Project $project */
		$project = Project::factory()->create();
		Board::factory()->with( [
			'project_id' => $project->get_id(),
			'folder_id'  => 0,
		] )->create( 3 );

		$path     = $this->get_full_endpoint( 'workspace-menu' );
		$request  = new WP_REST_Request( 'GET', $path );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertInstanceOf( WP_REST_Response::class, $response );
		$this->assertEquals( 200, $response->get_status() );
		$this->assertIsArray( $response->get_data() );
		$this->assertNotEmpty( $response->get_data() );
		$this->assertCount( 1, $response->get_data() );
		$this->assertEqualsCanonicalizing(
			$expected_menu,
			$response->get_data()
		);
	}

	public function test_move_item_api_empty_body() {
		global $wp_rest_server;

		$this->create_and_set_admin_user();

		$path     = $this->get_full_endpoint( 'workspace-menu/move-item' );
		$request  = new WP_REST_Request( 'POST', $path );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertInstanceOf( WP_REST_Response::class, $response );
		$this->assert_invalid_params_from_response( $response, self::REST_MISSING_CALLBACK_PARAM, [
			'object_id',
			'target_object_id',
			'target_object_type'
		] );
	}

	public function test_move_item_api_with_invalid_object_id() {
		global $wp_rest_server;

		$this->create_and_set_admin_user();

		$path    = $this->get_full_endpoint( 'workspace-menu/move-item' );
		$request = new WP_REST_Request( 'POST', $path );
		$request->set_body_params( [
			'object_id'          => 1,
			'target_object_id'   => 1,
			'target_object_type' => 'project'
		] );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertInstanceOf( WP_REST_Response::class, $response );
		$this->assert_invalid_params_from_response( $response, self::REST_INVALID_PARAM, [
			'object_id',
		] );
	}

}
