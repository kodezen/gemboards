<?php

namespace ZenBoards\factories;

use ZenBoards\Entities\Column;

class ColumnFactory extends ZenboardsFactory {

	protected int $board_id = 0;

	public function with_board( int $board_id ): self {
		$this->board_id = $board_id;

		return $this;
	}

	protected function create_object(): Column {
		$column = new Column();
		$column->set_board_id( $this->board_id );
		$title = $this->faker->sentence( 1 );
		$column->set_title( $title );
		$column->set_slug( sanitize_title( $title ) );
		$column->set_color( $this->faker->hexcolor() );

		return $column;
	}
}
