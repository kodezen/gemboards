<?php
namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ZenBoards\Utils\Helper;

class CreateCardAssigneesTable {
	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . Helper::BOARD_CARD_ASSIGNEES_TABLE_NAME;
		$sql        = "CREATE TABLE IF NOT EXISTS $table_name (
            id INT AUTO_INCREMENT PRIMARY KEY,
            card_id INT,
            user_id BIGINT UNSIGNED,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) $charset_collate;";
		dbDelta( $sql );
	}
}
