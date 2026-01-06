<?php

namespace GemBoards\factories;

use GemBoards\Entities\Card;
use GemBoards\entities\CardAssignee;
use GemBoards\Utils\Helper;
use GemBoardsPro\Entities\TaskChecklist;
use GemBoardsPro\Entities\TaskChecklistGroup;

class CardFactory extends GemboardsFactory {

	use HasCliProgressbar;

	protected function create_object( array $data ): Card {
		$card = new Card();

		if ( isset( $data['column_id'] ) ) {
			$card->set_column_id( $data['column_id'] );
		} else {
			$card->set_column_id( 0 );
		}

		if ( isset( $data['board_id'] ) ) {
			$card->set_board_id( $data['board_id'] );
		} else {
			$card->set_board_id( 0 );
		}

		if ( isset( $data['sprint_id'] ) ) {
			$card->set_sprint_id( $data['sprint_id'] );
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
		wp_set_object_terms( $card->get_task_id(), $priorities[ array_rand( $priorities ) ], 'gemboards_priority' );

		$labels = get_terms( [
			'taxonomy'   => 'gemboards_label',
			'hide_empty' => false,
		] );
		$labels = array_map( fn( $label ) => $label->slug, $labels );
		if ( 1 === count( $labels ) ) {
			wp_set_object_terms( $card->get_task_id(), $labels[0], 'gemboards_label' );
		} else if ( 1 < count( $labels ) ) {
			$random_slugs = array_rand( $labels, 2 );
			$selected     = [ $labels[ $random_slugs[0] ], $labels[ $random_slugs[1] ] ];
			wp_set_object_terms( $card->get_task_id(), $selected, 'gemboards_label' );
		}

		$card->save();

		if ( isset( $data['assignees'] ) ) {
			foreach ( $data['assignees'] as $assignee ) {
				$card_assignee = new CardAssignee();
				$card_assignee->set_card_id( $card->get_id() );
				$card_assignee->set_user_id( absint( $assignee ) );
				$card_assignee->save();
			}
		}

		if ( $this->faker->boolean() && ! ( $data['disable_checklist_creation'] ?? false ) && Helper::has_pro() ) {
			$checklist_groups = TaskChecklistGroup::factory()->with( [
				'card_id' => $card->get_id(),
			] )->create( $this->faker->numberBetween( 1, 4 ) );
			foreach ( $checklist_groups as $checklist_group ) {
				TaskChecklist::factory()->with( [
					'card_id'            => $card->get_id(),
					'checklist_group_id' => $checklist_group->get_id(),
				] )->create(
					$this->faker->numberBetween( 4, 8 ),
				);
			}
		}

		return $card;
	}
}
