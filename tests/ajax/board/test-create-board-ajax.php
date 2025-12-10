<?php

use ZenBoards\Entities\Board;
use ZenBoards\factories\FolderFactory;
use ZenBoards\factories\ProjectFactory;
use ZenBoards\Utils\Helper;

/**
 * @testdox ajax/board.php - create_board Ajax.
 */
class Test_Create_Board_Ajax extends Zenboards_Ajax_TestCase {

	protected string $action = 'create_board';

	/**
	 * @testdox with empty body.
	 */
	public function test_empty_body() {
		$this->_test_empty_body();
	}

	/**
	 * @testdox with empty board_title.
	 */
	public function test_empty_board_title() {
		$_POST['board_title'] = '';
		$this->send_ajax();
		$this->test_ajax_error();
	}

	/**
	 * @testdox with empty project_id.
	 */
	public function test_invalid_project_id() {
		$_POST['project_id'] = 9;
		$this->send_ajax();
		$this->test_ajax_error();
	}

	/**
	 * @testdox with invalid folder_id.
	 */
	public function test_invalid_folder_id() {
		$_POST['folder_id'] = 9;
		$this->send_ajax();
		$this->test_ajax_error();
	}


	/**
	 * @testdox with proper data.
	 */
	public function test_ajax() {
		$projects   = ProjectFactory::init()->create();
		$project    = reset( $projects );
		$project_id = $project->get_id();

		$folders   = FolderFactory::init()->create();
		$folder    = reset( $folders );
		$folder_id = $folder->get_id();

		$board_title               = 'Test board title';
		$board_type                = 'scrum';
		$icon_color                = '#22A06B';
		$_POST['board_title']      = $board_title;
		$_POST['board_type']       = $board_type;
		$_POST['project_id']       = $project_id;
		$_POST['folder_id']        = $folder_id;
		$_POST['board_icon_color'] = $icon_color;

		$this->send_ajax();
		$this->test_ajax_success();

		$response  = json_decode( $this->_last_response );
		$board_res = $response->data;
		$board_id  = $board_res->id;

		$this->assertEquals( $board_title, $board_res->title );
		$this->assertEquals( $board_type, $board_res->board_type );
		$this->assertEquals( $project_id, $board_res->project_id );
		$this->assertEquals( $folder_id, $board_res->folder_id );
		$this->assertEquals( $icon_color, $board_res->icon_color );
		$completed_column_id = $board_res->completed_column_id;
		$this->assertObjectHasProperty( 'completed_column_id', $board_res );
		$this->assertObjectHasProperty( 'created_at', $board_res );
		$this->assertObjectHasProperty( 'updated_at', $board_res );

		$board = Helper::get_board( $board_id );
		$this->assertInstanceOf( Board::class, $board );
		$this->assertEquals( $board_id, $board->get_id() );
		$this->assertEquals( $board_title, $board->get_title() );
		$this->assertEquals( $board_type, $board->get_board_type() );
		$this->assertEquals( $icon_color, $board->get_icon_color() );
		$this->assertEquals( $project_id, $board->get_project_id() );
		$this->assertEquals( $folder_id, $board->get_folder_id() );
		$this->assertEquals( $icon_color, $board->get_icon_color() );
		$this->assertEquals( $completed_column_id, $board->get_completed_column_id() );
		$this->assertCount( 3, $board->get_columns() );
	}
}
