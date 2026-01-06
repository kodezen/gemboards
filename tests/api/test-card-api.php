<?php

use GemBoards\Entities\Card;

/**
 * @testdox Card API
 */
class Test_Card_Api extends Gemboards_REST_Api_TestCase {

	public function test_register_routes() {
		$this->_test_register_routes( [
			[
				'endpoint' => 'cards/(?P<id>\d+)',
				'method'   => 'GET',
				'args'     => [
					'id' => [
						'type'        => 'integer',
						'required'    => true,
						'description' => __( 'Card ID', 'gemboards' ),
					],
				],
			]
		] );
	}

	public function test_blocks_unauthorized_users() {
		$card = Card::factory()->create();
		$this->_test_blocks_unauthorized_users( [
			[
				'endpoint' => "cards/{$card->get_id()}",
				'method'   => 'GET',
			]
		] );
	}

	/**
	 * @testdox with the wrong card id on Single API.
	 */
	public function test_wrong_id_single_card_api() {
		/** @var WP_REST_Server $wp_rest_server */
		global $wp_rest_server;
		$this->create_and_set_admin_user();

		$request  = new WP_REST_Request( 'GET', $this->get_full_endpoint( 'cards/1' ) );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertEquals( 400, $response->get_status() );
		$this->assert_invalid_params_from_response( $response, self::REST_INVALID_PARAM, [ 'id' ] );
	}

	/**
	 * @testdox with the card id (a task deleted) on Single API.
	 */
	public function test_task_deleted_single_card_api() {
		/** @var WP_REST_Server $wp_rest_server */
		global $wp_rest_server;
		$this->create_and_set_admin_user();

		/** @var Card $card */
		$card = Card::factory()->create();
		wp_delete_post( $card->get_task_id(), true );

		$request  = new WP_REST_Request( 'GET', $this->get_full_endpoint( "cards/{$card->get_id()}" ) );
		$response = $wp_rest_server->dispatch( $request );
		$this->assertEquals( 400, $response->get_status() );
		$this->assert_invalid_params_from_response( $response, 'gemboards_task_deleted', [ 'id' ] );
	}

}
