<?php

use GemBoards\Entities\Project;


/**
 * @testdox ajax/project.php - create_project Ajax.
 */
class Test_Create_Project_Ajax extends Gemboards_Ajax_TestCase {

	protected string $action = 'create_project';

	/**
	 * @testdox with empty body.
	 */
	public function test_empty_body() {
		$this->_test_empty_body();
	}

	/**
	 * @testdox with an empty title.
	 */
	public function test_empty_title() {
		$_POST['title'] = '';
		$this->send_ajax();
		$this->test_ajax_error();
	}

	/**
	 * @testdox with invalid id.
	 */
	public function test_invalid_id() {
		$_POST['id']    = 99;
		$_POST['title'] = 'Test Project';
		$this->send_ajax();
		$this->test_ajax_error();
	}

	/**
	 * @testdox with proper data - create a project.
	 */
	public function test_ajax() {
		$_POST['title'] = 'Test Project';
		$_POST['color'] = '#388BFF';
		$this->send_ajax();
		$this->test_ajax_success();
		$response = json_decode( $this->_last_response );
		$this->assertEquals( 'Test Project', $response->data->title );
		$this->assertEquals( '#388BFF', $response->data->color );
	}

	/**
	 * @testdox with proper data - update a project.
	 */
	public function test_update_project() {
		$project                  = Project::factory()->create();
		$_POST['id']              = $project->get_id();
		$title                    = 'Updated Project';
		$_POST['title']           = $title;
		$color                    = '#0767E5';
		$_POST['color']           = $color;
		$description              = 'A sample description.';
		$_POST['description']     = $description;
		$_POST['background_type'] = 'image';
		$_POST['background']      = 'https://picsum.photos/900';

		$this->send_ajax();
		$this->test_ajax_success();
		$response    = json_decode( $this->_last_response );
		$project_res = $response->data;
		$this->assertEquals( $title, $project_res->title );
		$this->assertEquals( $color, $project_res->color );
		$this->assertEquals( $description, $project_res->description );
		$this->assertEquals( 'image', $project_res->background_type );
		$this->assertEquals( 'https://picsum.photos/900', $project_res->background );
	}
}
