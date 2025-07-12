<?php

namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ZenBoards\Utils\Helper;

class CreateTaskCommentsTable {
	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . Helper::BOARD_COMMENTS_TABLE_NAME;
		$sql        = "CREATE TABLE IF NOT EXISTS $table_name (
			id INT AUTO_INCREMENT PRIMARY KEY,
			task_id INT NOT NULL,
			user_id BIGINT UNSIGNED NOT NULL,
			comment TEXT NOT NULL,
			created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
			updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
		) $charset_collate;";
		dbDelta( $sql );
	}
}
