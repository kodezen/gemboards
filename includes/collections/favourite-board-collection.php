<?php

namespace GemBoards\Collections;

use GemBoards\Classes\AbstractCollection;
use GemBoards\Entities\FavouriteBoard;

class FavouriteBoardCollection extends AbstractCollection {

	protected string $table = 'gemboards_favourite_boards';

	protected string $object_type = 'favourite_board';

	protected string $primary_key = 'id';

	protected string $order_by = 'id';

	protected string $order       = 'ASC';
	protected string $return_type = FavouriteBoard::class;

}
