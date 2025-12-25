<?php

namespace GemBoards\utils\traits;

use Exception;
use GemBoards\Classes\Exception\GemboardsException;
use GemBoards\Entities\Column;

trait Board {

	public static function get_board( int $id ) {
		try {
			return new \GemBoards\Entities\Board( $id );
		} catch ( GemBoardsException | Exception $e ) {
			return false;
		}
	}

	public static function get_column( int $id ) {
		try {
			return new Column( $id );
		} catch ( GemBoardsException | Exception $e ) {
			return false;
		}
	}

}
