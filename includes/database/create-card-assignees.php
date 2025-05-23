<?php
namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class CreateCardAssigneesTable {
	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . ZENBOARDS_PLUGIN_SLUG . '_card_assignees';
		$sql        = "CREATE TABLE IF NOT EXISTS $table_name (
            id INT AUTO_INCREMENT PRIMARY KEY,
            card_id INT,
            user_id BIGINT UNSIGNED
        ) $charset_collate;";
		dbDelta( $sql );
	}
}
