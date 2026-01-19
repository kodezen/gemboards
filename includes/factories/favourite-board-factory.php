<?php

namespace GemBoards\factories;

use GemBoards\Entities\FavouriteBoard;

class FavouriteBoardFactory extends GemboardsFactory {

	protected function create_object( array $data ): FavouriteBoard {
		$favourite_board = new FavouriteBoard();
		$favourite_board->set_board_id( $data['board_id'] ?? 0 );
		$favourite_board->set_user_id($data['user_id'] ?? 0);
		$favourite_board->set_sort_order($data['sort_order'] ?? 1);
		$favourite_board->save();

		return $favourite_board;
	}
}
