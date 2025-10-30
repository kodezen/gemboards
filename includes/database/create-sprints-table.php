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
            id BIGINT(20) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            project_id BIGINT(20) UNSIGNED NOT NULL,
            title VARCHAR(100),
            start_date DATE,
            end_date DATE,
            is_active BOOLEAN DEFAULT FALSE,
            is_completed BOOLEAN DEFAULT FALSE
        ) $charset_collate;";
		dbDelta( $sql );
	}
}
