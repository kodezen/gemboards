<?php

namespace ZenBoards;

use ZenBoards\API\Boards;
use ZenBoards\API\Cards;
use ZenBoards\API\Dashboard;
use ZenBoards\api\Menu;
use ZenBoards\API\Notification;
use ZenBoards\API\Search;
use ZenBoards\API\Users;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class API {
	public static function init() {
		Menu::init();
		Boards::init();
		Cards::init();
		Notification::init();
		Dashboard::init();
		Users::init();
		Search::init();
	}
}
