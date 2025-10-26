<?php
namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ZenBoards\Utils\Helper;

class CreateCardAssigneesTable {
	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . Helper::CARD_ASSIGNEES_TABLE_NAME;
		$sql        = "CREATE TABLE IF NOT EXISTS $table_name (
            id BIGINT(20) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            card_id BIGINT(20) UNSIGNED NOT NULL,
            user_id BIGINT(20) UNSIGNED NOT NULL,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) $charset_collate;";
		dbDelta( $sql );
	}
}
