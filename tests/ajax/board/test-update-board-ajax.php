<?php

use ZenBoards\Entities\Board;
use ZenBoards\Entities\Folder;
use ZenBoards\Entities\Project;
use ZenBoards\Utils\Helper;

/**
 * @testdox ajax/board.php - update_board Ajax.
 */
class Test_Update_Board_Ajax extends Zenboards_Ajax_TestCase {

	protected string $action = 'update_board';

	/**
	 * @testdox with empty body.
	 */
	public function test_empty_body() {
		$this->_test_empty_body();
	}

	/**
	 * @testdox with invalid board_id.
	 */
	public function test_invalid_board_id() {
		$_POST['board_id'] = 99;
		$this->send_ajax();
		$this->test_ajax_error();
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
	 * @testdox with invalid completed_column_id.
	 */
	public function test_invalid_done_column_id() {
		$_POST['completed_column_id'] = 1;
		$this->send_ajax();
		$this->test_ajax_error();
	}

	/**
	 * @testdox with proper data.
	 */
	public function test_ajax() {
		$project    = Project::factory()->create();
		$project_id = $project->get_id();

		$project        = Project::factory()->create();
		$new_project_id = $project->get_id();

		$folder        = Folder::factory()->with( [
			'project_id' => $project_id,
		] )->create();
		$new_folder_id = $folder->get_id();

		/** @var Board $board */
		$board      = Board::factory()->random_projects( [ $project_id ] )->create();
		$board_id   = $board->get_id();
		$board_type = $board->get_type();
		$icon_color = $board->get_icon_color();

		$new_completed_column_id = 0;
		foreach ( $board->get_columns() as $column ) {
			if ( 'in-progress' === $column->get_slug() ) {
				$new_completed_column_id = $column->get_id();
				break;
			}
		}

		$new_board_title           = 'Test board title';
		$new_board_type            = 'scrum' === $board_type ? 'kanban' : 'scrum';
		$new_icon_color            = $this->modify_color( $icon_color );
		$_POST['id']               = $board_id;
		$_POST['board_title']      = $new_board_title;
		$_POST['board_type']       = $new_board_type;
		$_POST['project_id']       = $new_project_id;
		$_POST['folder_id']        = $new_folder_id;
		$_POST['board_icon_color'] = $new_icon_color;
		if ( $new_completed_column_id ) {
			$_POST['completed_column_id'] = $new_completed_column_id;
		}

		$this->send_ajax();
		$this->test_ajax_success();

		$new_board = Helper::get_board( $board_id );
		$this->assertEquals( $new_board_title, $new_board->get_title() );
		$this->assertEquals( $new_board_type, $new_board->get_board_type() );
		$this->assertEquals( $new_project_id, $new_board->get_project_id() );
		$this->assertEquals( $new_folder_id, $new_board->get_folder_id() );
		$this->assertEquals( $new_icon_color, $new_board->get_icon_color() );
		$this->assertEquals( $new_completed_column_id, $new_board->get_completed_column_id() );

		$response  = json_decode( $this->_last_response );
		$board_res = $response->data;
		$this->assertEquals( $board_id, $board_res->id );
		$this->assertEquals( $new_board_title, $board_res->title );
		$this->assertEquals( $new_board_type, $board_res->board_type );
		$this->assertEquals( $new_project_id, $board_res->project_id );
		$this->assertEquals( $new_folder_id, $board_res->folder_id );
		$this->assertEquals( $new_icon_color, $board_res->icon_color );
		$this->assertEquals( $new_completed_column_id, $board_res->completed_column_id );
		$this->assertObjectHasProperty( 'created_at', $board_res );
		$this->assertObjectHasProperty( 'updated_at', $board_res );
	}

	/**
	 * @testdox without board_type.
	 */
	public function test_ajax_without_board_update() {
		$project = Project::factory()->create();

		/** @var Board $board */
		$board = Board::factory()->with( [
			'project_id' => $project->get_id(),
			'board_type' => 'scrum',
		] )->create();

		$_POST['id']          = $board->get_id();
		$_POST['board_title'] = $board->get_title();
		$this->send_ajax();
		$this->test_ajax_success();

		$response  = json_decode( $this->_last_response );
		$board_res = $response->data;
		$this->assertEquals( 'scrum', $board_res->board_type );

		$board_object = Helper::get_board( $board->get_id() );
		$this->assertEquals( 'scrum', $board_object->get_board_type() );
	}

}
