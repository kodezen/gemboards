<?php
namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}


use ZenBoards\Utils\Helper;

class CreateSprintsTable {
	public static function up( $prefix, $charset_collate ) {
        $table_name = $prefix . Helper::BOARD_SPRINTS_TABLE_NAME;
		$sql        = "CREATE TABLE IF NOT EXISTS $table_name (
            id INT AUTO_INCREMENT PRIMARY KEY,
            board_id INT,
            title VARCHAR(100),
            slug VARCHAR(100),
            start_date DATE,
            end_date DATE,
            is_active BOOLEAN DEFAULT FALSE,
            is_completed BOOLEAN DEFAULT FALSE
        ) $charset_collate;";
		dbDelta( $sql );
	}
}
