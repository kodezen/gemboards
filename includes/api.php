<?php

namespace GemBoards;

use GemBoards\API\Boards;
use GemBoards\API\Cards;
use GemBoards\API\Dashboard;
use GemBoards\api\Menu;
use GemBoards\API\Notification;
use GemBoards\API\Search;
use GemBoards\API\Users;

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
