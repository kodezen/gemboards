<?php

namespace ZemBoards\utils\traits;

use Exception;
use ZemBoards\Classes\Exception\ZenboardsException;
use ZemBoards\Entities\Column;

trait Board {

	public static function get_board( int $id ) {
		try {
			return new \ZemBoards\Entities\Board( $id );
		} catch ( ZemBoardsException | Exception $e ) {
			return false;
		}
	}

	public static function get_column( int $id ) {
		try {
			return new Column( $id );
		} catch ( ZemBoardsException | Exception $e ) {
			return false;
		}
	}

}
