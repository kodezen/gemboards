<?php

namespace ZenBoards\factories;

use ZenBoards\Classes\AbstractEntity;
use ZenBoards\Entities\Card;
use ZenBoards\entities\CardAssignee;
use ZenBoards\factories\ZenboardsFactory;
use ZenBoards\Utils\Helper;

class CardFactory extends ZenboardsFactory {

	use HasCliProgressbar;

	protected array $column_ids = [];
	protected array $board_ids = [];
	protected array $sprint_ids = [];
	protected array $assignees = [];

	public function with_columns( array $column_ids ): self {
		$this->column_ids = $column_ids;

		return $this;
	}

	public function with_boards( array $board_ids ): self {
		$this->board_ids = $board_ids;

		return $this;
	}

	public function with_sprints( array $sprint_ids ): self {
		$this->sprint_ids = $sprint_ids;

		return $this;
	}

	public function with_assignees( array $assignees ): self {
		$this->assignees = $assignees;

		return $this;
	}

	protected function create_object(): AbstractEntity {
		$card = new Card();

		if ( empty( $this->column_ids ) ) {
			$column = ColumnFactory::init()->create();
			$column = reset( $column );
			$card->set_column_id( $column->get_id() );
		} else {
			$card->set_column_id( $this->column_ids[ array_rand( $this->column_ids ) ] );
		}

		if ( empty( $this->board_ids ) ) {
			$board = BoardFactory::init()->create();
			$board = reset( $board );
			$card->set_board_id( $board->get_id() );
		} else {
			$card->set_board_id( $this->board_ids[ array_rand( $this->board_ids ) ] );
		}

		if ( ! empty( $this->sprint_ids ) ) {
			$card->set_sprint_id( $this->sprint_ids[ array_rand( $this->sprint_ids ) ] );
		}

		$card->set_due_date( $this->faker->boolean()
			? $this->faker->dateTimeBetween( 'now', '+1 week' )->format( 'Y-m-d H:i:s' )
			: null );

		$task_id = wp_insert_post( [
			'post_title'   => $this->faker->sentence( 1 ),
			'post_content' => $this->faker->paragraph(),
			'post_type'    => Helper::BOARD_TASK_POST_TYPE,
			'post_status'  => 'publish',
			'post_author'  => 1,
		] );
		$card->set_task_id( $task_id );

		$priorities = [ 'low', 'medium', 'high' ];
		wp_set_object_terms( $card->get_task_id(), $priorities[ array_rand( $priorities ) ], 'zenboards_priority' );

		$labels = get_terms( [
			'taxonomy'   => 'zenboards_label',
			'hide_empty' => false,
		] );
		$labels = array_map( fn( $label ) => $label->slug, $labels );
		if ( 1 === count( $labels ) ) {
			wp_set_object_terms( $card->get_task_id(), $labels[0], 'zenboards_label' );
		} else if ( 1 < count( $labels ) ) {
			$random_slugs = array_rand( $labels, 2 );
			$selected     = [ $labels[ $random_slugs[0] ], $labels[ $random_slugs[1] ] ];
			wp_set_object_terms( $card->get_task_id(), $selected, 'zenboards_label' );
		}

		$card->save();

		if ( ! empty( $this->assignees ) ) {
			foreach ( $this->assignees as $assignee ) {
				$card_assignee = new CardAssignee();
				$card_assignee->set_card_id( $card->get_id() );
				$card_assignee->set_user_id( absint( $assignee ) );
				$card_assignee->save();
			}
		}

		if ( $this->faker->boolean() ) {
			$checklist_groups = ChecklistGroupFactory::init()->with_card( $card->get_id() )->create( $this->faker->numberBetween( 1, 4 ) );
			foreach ( $checklist_groups as $checklist_group ) {
				ChecklistFactory::init()->with_card( $card->get_id() )->with_checklist_group( $checklist_group->get_id() )->create(
					$this->faker->numberBetween( 4, 8 ),
				);
			}
		}

		return $card;
	}
}
