<?php

namespace ZemBoards\factories;

use ZemBoardsPro\Entities\Sprint;

class SprintFactory extends ZenboardsFactory {

	use HasCliProgressbar;

	protected function create_object( array $data ): Sprint {
		$sprint = new Sprint();
		$sprint->set_board_id( $data['board_id'] ?? 0 );
		$title = $this->faker->sentence( 1 );
		$sprint->set_title( $title );
		$sprint->set_slug( sanitize_title( $title ) );
		$sprint->set_goal( $this->faker->paragraph() );
		$start_date = current_time( 'mysql' );
		$sprint->set_start_date( $start_date );
		$sprint->set_end_date( $this->faker->dateTimeBetween( $start_date, '+1 week' )->format( 'Y-m-d H:i:s' ) );
		$sprint->is_active( true );
		$sprint->save();

		return $sprint;
	}
}
