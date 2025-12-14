<?php

use ZenBoards\factories\BoardFactory;

/**
 * @testdox Board API
 */
class Test_Board_Api extends Zenboards_REST_Api_TestCase {

	public function test_register_routes() {
		$this->_test_register_routes( [
			[
				'endpoint' => 'boards',
				'methods'  => [ 'GET' ],
			],
			[
				'endpoint' => 'boards/(?P<id>\d+)',
				'methods'  => [ 'GET' ],
			]
		] );
	}

	public function test_blocks_unauthorized_users() {
		$boards = BoardFactory::init()->create();
		$board  = reset( $boards );
		$this->_test_blocks_unauthorized_users( [
			[
				'endpoint' => 'boards',
				'methods'  => [ 'GET' ],
			],
			[
				'endpoint' => "boards/{$board->get_id()}",
				'methods'  => [ 'GET' ],
			]
		] );
	}

}
