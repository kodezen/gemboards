<?php

namespace ZemBoards;

use ZemBoards\API\Boards;
use ZemBoards\API\Cards;
use ZemBoards\API\Dashboard;
use ZemBoards\api\Menu;
use ZemBoards\API\Notification;
use ZemBoards\API\Search;
use ZemBoards\API\Users;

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
