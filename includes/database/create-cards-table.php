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
            id BIGINT(20) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            task_id BIGINT(20) UNSIGNED NOT NULL,
            board_id BIGINT(20) UNSIGNED NOT NULL,
            column_id BIGINT(20) UNSIGNED NOT NULL,
            sprint_id BIGINT(20) UNSIGNED,
            sort_order INT,
            is_completed TINYINT(1) DEFAULT 0,
            archived TINYINT(1) DEFAULT 0,
            due_date DATE NULL DEFAULT NULL,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) $charset_collate;";
		dbDelta( $sql );
	}

}
