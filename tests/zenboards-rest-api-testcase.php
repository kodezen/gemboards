<?php

abstract class Zenboards_REST_Api_TestCase extends WP_Test_REST_TestCase {

	use Zenboards_Test_Helper;

	protected string $namespace = '/zenboards/v1';

	public function setUp(): void {
		parent::setUp();

		\ZenBoards\Database::create_initial_custom_table();

		global $wp_rest_server;
		$wp_rest_server = new WP_REST_Server();

		do_action( 'rest_api_init' );
	}

	public function tearDown(): void {
		parent::tearDown();
		global $wp_rest_server;
		$wp_rest_server = null;
	}

	abstract public function test_register_routes();

	/**
	 * @param array $endpoints
	 *
	 * @return void
	 */
	protected function _test_register_routes( array $endpoints ) {
		/** @var WP_REST_Server $wp_rest_server */
		global $wp_rest_server;
		$routes = $wp_rest_server->get_routes();

		// Boot the REST API server
		$namespace = $this->namespace;
		$this->assertArrayHasKey( $namespace, $routes );

		// Check endpoint exists
		foreach ( $endpoints as $endpoint ) {
			$path = $this->get_full_endpoint( $endpoint['endpoint'] );
			$this->assertArrayHasKey( $path, $routes );

			foreach ( $routes[ $path ] as $route ) {
				$this->assertIsCallable( $route['callback'], "$path Endpoint callback is not callable." );
				if ( isset( $route['permission_callback'] ) ) {
					$this->assertIsCallable( $route['permission_callback'], "$path Endpoint permission_callback is not callable." );
				}
			}

			$registered_methods = [];
			foreach ( $routes[ $path ] as $route ) {
				$registered_methods = array_merge( $registered_methods, array_keys( $route['methods'] ) );
			}

			foreach ( $endpoint['methods'] as $method ) {
				$this->assertContains( $method, $registered_methods, "$method method not registered." );
			}
		}
	}

	/**
	 * @doesNotPerformAssertions
	 */
	public function test_blocks_unauthorized_users() {
	}

	protected function _test_blocks_unauthorized_users( array $endpoints ) {
		/** @var WP_REST_Server $wp_rest_server */
		global $wp_rest_server;

		foreach ( $endpoints as $endpoint ) {
			$request = new WP_REST_Request( 'GET', $this->get_full_endpoint( $endpoint['endpoint'] ) );
			if ( isset( $endpoint['query_params'] ) ) {
				$request->set_query_params( $endpoint['query_params'] );
			}
			$response = $wp_rest_server->dispatch( $request );
			$this->assertEquals( 401, $response->get_status() );
		}
	}

	protected function get_full_endpoint( string $endpoint ): string {
		return "$this->namespace/$endpoint";
	}

}
