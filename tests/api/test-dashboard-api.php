<?php

class Test_Dashboard_Api extends Zenboards_REST_Api_TestCase {

	public function test_register_routes() {
		$this->_test_register_routes([
			[
				'endpoint' => 'dashboard/current-week-tasks',
				'methods'  => [ 'GET' ],
			],
			[
				'endpoint' => 'dashboard/stats',
				'methods'  => [ 'GET' ],
			]
		]);
	}

	public function test_blocks_unauthorized_users() {
		$this->_test_blocks_unauthorized_users([
			[
				'endpoint' => 'dashboard/current-week-tasks',
				'methods'  => [ 'GET' ],
			],
			[
				'endpoint' => 'dashboard/stats',
				'methods'  => [ 'GET' ],
			]
		]);
	}

	public function test_stats_endpoint() {
		/** @var WP_REST_Server $wp_rest_server */
		global $wp_rest_server;

		$this->create_and_set_admin_user();



		$path = $this->get_full_endpoint('dashboard/stats');
		$request  = new WP_REST_Request( 'GET', $path, [
			'accept_json' => true,
		] );
		$request->set_header( 'Accept', 'application/json' );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertInstanceOf( WP_REST_Response::class, $response );
		$this->assertEquals( 200, $response->get_status() );
	}
}
