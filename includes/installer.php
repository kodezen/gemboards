<?php
namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Installer {
	public static function init() {
		Database::create_initial_custom_table();
	}
}
