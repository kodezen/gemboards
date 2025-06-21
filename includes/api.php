<?php
namespace ZenBoards;

use ZenBoards\API\Boards;
use ZenBoards\Utils\Helper;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class API {
    public static function init() {
        Boards::init();
    }
}
