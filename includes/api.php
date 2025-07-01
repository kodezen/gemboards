<?php
namespace ZenBoards;

use ZenBoards\API\Boards;
use ZenBoards\API\Cards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class API {
    public static function init() {
        Boards::init();
        Cards::init();
    }
}
