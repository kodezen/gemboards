<?php

use GemBoards\Database;

abstract class Gemboards_REST_Api_TestCase extends WP_Test_REST_TestCase {

	use Gemboards_Test_Helper;

	protected string $namespace = '/gemboards/v1';

	public const REST_MISSING_CALLBACK_PARAM = 'rest_missing_callback_param';
	public const REST_INVALID_PARAM = 'rest_invalid_param';

	public function setUp(): void {
		parent::setUp();

		Database::create_initial_custom_table();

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
			$actual_args        = [];
			foreach ( $routes[ $path ] as $route ) {
				$registered_methods = array_merge( $registered_methods, array_keys( $route['methods'] ) );
				if ( in_array( $endpoint['method'], array_keys( $route['methods'] ), true ) ) {
					$actual_args = $route['args'];
				}
			}

			$this->assertContains( $endpoint['method'], $registered_methods, "{$endpoint['method']} method not registered." );
			$this->assertSame( $endpoint['args'] ?? [], $actual_args );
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
			$request = new WP_REST_Request( $endpoint['method'], $this->get_full_endpoint( $endpoint['endpoint'] ) );
			if ( isset( $endpoint['query_params'] ) ) {
				$request->set_query_params( $endpoint['query_params'] );
			}
			if ( isset( $endpoint['body_params'] ) ) {
				$request->set_query_params( $endpoint['body_params'] );
			}
			$response = $wp_rest_server->dispatch( $request );
			$this->assertEquals( 401, $response->get_status() );
		}
	}

	protected function assert_invalid_params_from_response( WP_REST_Response $response, string $code, array $params ) {
		$this->assertEquals( 400, $response->get_status() );
		$data = $response->get_data();
		$this->assertIsArray( $data );
		$this->assertArrayHasKey( 'code', $data );
		$this->assertEquals( $code, $data['code'] );
		$this->assertIsArray( $data['data'] );
		$this->assertSame( $params, $data['data']['params'] );
	}

	protected function get_full_endpoint( string $endpoint ): string {
		return "$this->namespace/$endpoint";
	}

}
