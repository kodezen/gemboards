<?php
namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class CreateBoardsTable {
	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . ZENBOARDS_PLUGIN_SLUG . '_boards';
		$sql        = "CREATE TABLE IF NOT EXISTS $table_name (
            id INT AUTO_INCREMENT PRIMARY KEY,
            board_type VARCHAR(20),
            title VARCHAR(255),
            slug VARCHAR(200),
            owner_id BIGINT UNSIGNED,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        ) $charset_collate;";
		dbDelta( $sql );
	}
}
