<?php

use ZemBoards\Entities\Board;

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
						'description' => __( 'Board ID', 'gemboards' ),
					],
					'search'       => [
						'type'        => 'string',
						'required'    => false,
						'default'     => '',
						'description' => __( 'Search query.', 'gemboards' ),
					],
					'assignee_ids' => [
						'type'        => 'string',
						'required'    => false,
						'description' => __( 'card assignee filter', 'gemboards' ),
					],
					'page'         => [
						'type'        => 'integer',
						'required'    => false,
						'description' => __( 'Current page', 'gemboards' ),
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
