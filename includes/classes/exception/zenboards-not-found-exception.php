<?php

namespace ZenBoards\classes\exception;

if ( ! defined( 'ABSPATH' ) ) {
	die();
}

use Throwable;

class ZenboardsNotFoundException extends ZenBoardsException {
	public function __construct( string $message, $data = null, ?Throwable $previous = null ) {
		parent::__construct( $message, 'error-no-record', $data, 404, $previous );
	}
}
