<?php

namespace ZenBoards\utils\traits;

use Exception;
use ZenBoards\Classes\Exception\ZenboardsException;

trait Board {

	public static function get_board( int $id ) {
		try {
			return new \ZenBoards\Entities\Board( $id );
		} catch ( ZenBoardsException|Exception $e ) {
			return false;
		}
	}

}
