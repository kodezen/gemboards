<?php
namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class CreateCardsTable {
	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . ZENBOARDS_PLUGIN_SLUG . '_cards';
		$sql        = "CREATE TABLE IF NOT EXISTS $table_name (
            id INT AUTO_INCREMENT PRIMARY KEY,
            board_id INT,
            column_id INT,
            sprint_id INT,
            sort_order INT,
            due_date DATE
        ) $charset_collate;";
		dbDelta( $sql );
	}
}
