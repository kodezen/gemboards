<?php

namespace ZenBoards\utils\traits;

use Exception;
use ZenBoards\Classes\Exception\ZenboardsException;
use ZenBoards\Entities\NotifiedUser;

trait Notification {

	public static function get_notification( int $id ) {
		try {
			return new \ZenBoards\Entities\Notification( $id );
		} catch ( ZenBoardsException | Exception $e ) {
			return false;
		}
	}

	public static function get_notified_user( int $id ) {
		try {
			return new NotifiedUser( $id );
		} catch ( ZenBoardsException | Exception $e ) {
			return false;
		}
	}
}
