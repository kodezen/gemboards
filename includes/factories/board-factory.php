<?php

namespace GemBoards\factories;

use GemBoards\Entities\Board;
use GemBoards\Entities\Column;
use GemBoards\Entities\Project;

class BoardFactory extends GemboardsFactory {

	use HasCliProgressbar;

	protected array $project_ids = [];
	protected array $folder_ids  = [];
	protected bool $new_folder   = false;

	public function random_projects( array $project_ids ): BoardFactory {
		$this->project_ids = $project_ids;

		return $this;
	}

	public function random_folders( array $folder_ids ): BoardFactory {
		$this->folder_ids = $folder_ids;

		return $this;
	}

	public function with_new_folder(): BoardFactory {
		$this->new_folder = true;

		return $this;
	}

	protected function create_object( array $data = [] ): Board {
		$board = new Board();
		$board->set_title( $this->faker->sentence( 1 ) );
		if ( isset( $data['project_id'] ) ) {
			$board->set_project_id( $data['project_id'] );
		} elseif ( empty( $this->project_ids ) ) {
			$project = Project::factory()->create();
			if ( ! $project ) {
				// incomplete board!
				return $board;
			}
			$board->set_project_id( $project->get_id() );
		} else {
			$board->set_project_id( $this->project_ids[ array_rand( $this->project_ids ) ] );
		}

		if ( isset( $data['board_type'] ) ) {
			$board->set_board_type( $data['board_type'] );
		} else {
			$board_types = [ 'kanban', 'scrum' ];
			$board->set_board_type( $board_types[ array_rand( $board_types ) ] );
		}

		$board->set_icon_color( $this->faker->hexColor() );

		if ( isset( $data['folder_id'] ) ) {
			$board->set_folder_id( $data['folder_id'] );
		} elseif ( $this->new_folder ) {
			$folder = FolderFactory::init()->create();
			$folder = reset( $folder );
			$board->set_folder_id( $folder->get_id() );
		} elseif ( ! empty( $this->folder_ids ) ) {
			$board->set_folder_id( $this->folder_ids[ array_rand( $this->folder_ids ) ] );
		} else {
			$board->set_folder_id( 0 );
		}
		$board->save();

		$columns = [
			[
				'title'      => 'To Do',
				'color'      => '#141A24',
				'sort_order' => 1,
			],
			[
				'title'      => 'In Progress',
				'color'      => '#EA580C',
				'sort_order' => 2,
			],
			[
				'title'      => 'Done',
				'color'      => '#22A06B',
				'sort_order' => 3,
			],
		];
		foreach ( $columns as $column_data ) {
			$column = new Column();
			$column->set_board_id( $board->get_id() );
			$column->set_title( $column_data['title'] );
			$column->set_slug( sanitize_title( $column_data['title'] ) );
			$column->set_color( $column_data['color'] );
			$column->set_sort_order( $column_data['sort_order'] );
			$column->save();
		}

		$done_column_id = 0;
		foreach ( $board->get_columns() as $column ) {
			if ( 'done' === $column->get_slug() ) {
				$done_column_id = $column->get_id();
				break;
			}
		}

		if ( $done_column_id ) {
			$board->set_completed_column_id( $done_column_id );
			$board->save();
		}

		return $board;
	}
}
