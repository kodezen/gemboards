<?php

namespace ZemBoards\utils\traits;

use Exception;
use ZemBoards\Classes\Exception\ZenboardsException;
use ZemBoards\Entities\NotifiedUser;

trait Notification {

	public static function get_notification( int $id ) {
		try {
			return new \ZemBoards\Entities\Notification( $id );
		} catch ( ZemBoardsException | Exception $e ) {
			return false;
		}
	}

	public static function get_notified_user( int $id ) {
		try {
			return new NotifiedUser( $id );
		} catch ( ZemBoardsException | Exception $e ) {
			return false;
		}
	}
}
