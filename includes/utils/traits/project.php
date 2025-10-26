<?php

namespace ZenBoards\utils\traits;

use Exception;
use ZenBoards\Classes\Exception\ZenboardsException;
use ZenBoards\Entities\Folder;

trait Project {

	public static function get_project( int $id ) {
		try {
			return new \ZenBoards\Entities\Project( $id );
		} catch ( ZenBoardsException|Exception $e ) {
			return false;
		}
	}

	public static function get_folder( int $id ) {
		try {
			return new Folder( $id );
		} catch ( ZenBoardsException|Exception $e ) {
			return false;
		}
	}
}
