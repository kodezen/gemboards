<?php

namespace GemBoards\factories;

use GemBoards\Entities\Column;

class ColumnFactory extends ZenboardsFactory {

	protected function create_object( array $data ): Column {
		$column = new Column();
		$column->set_board_id( $data['board_id'] ?? 0 );
		$title = $this->faker->sentence( 1 );
		$column->set_title( $title );
		$column->set_slug( sanitize_title( $title ) );
		$column->set_color( $this->faker->hexcolor() );

		return $column;
	}
}
