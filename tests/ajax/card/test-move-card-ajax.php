<?php

use ZenBoards\Entities\Board;
use ZenBoards\Entities\Card;
use ZenBoards\factories\BoardFactory;
use ZenBoards\factories\CardFactory;
use ZenBoards\Utils\Helper;

/**
 * @testdox ajax/card.php - move_card Ajax.
 */
class Test_Move_Card_Ajax extends Zenboards_Ajax_TestCase {

	protected string $action = 'move_card';

	/**
	 * @testdox with empty body.
	 */
	public function test_empty_body() {
		$this->_test_empty_body();
	}

	/**
	 * @testdox with invalid card_id.
	 */
	public function test_invalid_card_id() {
		$_POST['card_id'] = 99;
		$this->send_ajax();
		$this->test_ajax_error();
	}

	/**
	 * @testdox with proper data - Kanban board.
	 */
	public function test_ajax() {
		$boards = BoardFactory::init()->with_board_type( 'kanban' )->create();
		/** @var Board $board */
		$board      = reset( $boards );
		$column_ids = array_map( fn( $column ) => $column->get_id(), $board->get_columns() );
		$cards      = CardFactory::init()->with_boards( [ $board->get_id() ] )->with_columns( [ $column_ids[0] ] )->create();
		/** @var Card $card */
		$card               = reset( $cards );
		$card_column_id     = $card->get_column_id();
		$new_column_id      = $board->get_completed_column_id();
		$_POST['card_id']   = $card->get_id();
		$_POST['column_id'] = $new_column_id;
		$this->send_ajax();
		$this->test_ajax_success();

		$response = json_decode( $this->_last_response );
		$card_res = $response->data;
		$this->assertEquals( $card->get_id(), $card_res->id );
		$this->assertEquals( $card->get_task()->post_title, $card_res->title );
		$this->assertEquals( $card->get_task()->ID, $card_res->task_id );
		$this->assertEquals( $card->get_sprint_id(), $card_res->sprint_id );
		$this->assertEquals( $card->get_sort_order(), $card_res->sort_order );
		$this->assertEquals( $card->get_board_id(), $card_res->board_id );
		$this->assertEquals( $new_column_id, $card_res->column_id );
		$this->assertNotEquals( $card_column_id, $card_res->column_id );
		$this->assertTrue( $card_res->is_completed );

		$card = Helper::get_card( $card->get_id() );
		$this->assertEquals( $new_column_id, $card->get_column_id() );
		$this->assertTrue( $card->is_completed() );
	}

}
