<?php

use ZenBoards\factories\BoardFactory;

/**
 * @testdox Menu API
 */
class Test_Menu_Api extends Zenboards_REST_Api_TestCase {

	public function test_register_routes() {
		$this->_test_register_routes( [
			[
				'endpoint' => 'workspace-menu',
				'methods'  => [ 'GET' ],
			],
		] );
	}

	public function test_blocks_unauthorized_users() {
		$this->_test_blocks_unauthorized_users( [
			[
				'endpoint' => 'workspace-menu',
				'methods'  => [ 'GET' ],
			],
		] );
	}

	/**
	 * @testdox Empty response for new user.
	 */
	public function test_menu_api_blank_response() {
		global $wp_rest_server;
		BoardFactory::init()->create(5);

		$this->create_and_set_subscriber_user();
		$path     = $this->get_full_endpoint( 'workspace-menu' );
		$request  = new WP_REST_Request( 'GET', $path );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertInstanceOf( WP_REST_Response::class, $response );
		$this->assertEquals( 200, $response->get_status() );
		$this->assertIsArray( $response->get_data() );
		$this->assertEmpty( $response->get_data() );
	}

	/**
	 * @testdox Full response for admin user.
	 */
	public function test_menu_api_full_response() {
		global $wp_rest_server;
		BoardFactory::init()->create(5);

		$this->create_and_set_admin_user();
		$path     = $this->get_full_endpoint( 'workspace-menu' );
		$request  = new WP_REST_Request( 'GET', $path );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertInstanceOf( WP_REST_Response::class, $response );
		$this->assertEquals( 200, $response->get_status() );
		$this->assertIsArray( $response->get_data() );
		$this->assertNotEmpty( $response->get_data() );
	}

}
