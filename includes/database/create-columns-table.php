<?php
namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ZenBoards\Utils\Helper;

class CreateColumnsTable {
	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . Helper::BOARD_COLUMN_TABLE_NAME;
		$sql        = "CREATE TABLE IF NOT EXISTS $table_name (
            id INT AUTO_INCREMENT PRIMARY KEY,
            board_id INT,
            title VARCHAR(100),
            slug VARCHAR(100),
            sort_order INT,
            status_slug VARCHAR(50),
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) $charset_collate;";
		dbDelta( $sql );
	}
}
