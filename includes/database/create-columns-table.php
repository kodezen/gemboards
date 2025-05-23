<?php
namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class CreateColumnsTable {
	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . ZENBOARDS_PLUGIN_SLUG . '_columns';
		$sql        = "CREATE TABLE IF NOT EXISTS $table_name (
            id INT AUTO_INCREMENT PRIMARY KEY,
            board_id INT,
            title VARCHAR(100),
            slug VARCHAR(100),
            sort_order INT,
            status_slug VARCHAR(50)
        ) $charset_collate;";
		dbDelta( $sql );
	}
}
