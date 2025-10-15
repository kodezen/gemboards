<?php
namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ZenBoards\Utils\Helper;

class CreateCardsTable {
	public static function up( $prefix, $charset_collate ) {
        $table_name = $prefix . Helper::BOARD_CARD_TABLE_NAME;
		$sql        = "CREATE TABLE IF NOT EXISTS $table_name (
            id INT AUTO_INCREMENT PRIMARY KEY,
            task_id INT,
            board_id INT,
            column_id INT,
            sprint_id INT,
            sort_order INT,
            is_completed TINYINT(1) DEFAULT 0,
            archived TINYINT(1) DEFAULT 0,
            -- started_date DATE,
            due_date DATE,
            status_slug VARCHAR(50),
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) $charset_collate;";
		dbDelta( $sql );
	}
}
