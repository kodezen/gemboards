<?php
namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ZenBoards\Utils\Helper;

class CreateCardAssigneesTable {

	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . Helper::CARD_ASSIGNEES_TABLE_NAME;
		$sql        = "CREATE TABLE $table_name (
            id BIGINT(20) UNSIGNED NOT NULL AUTO_INCREMENT,
            card_id BIGINT(20) UNSIGNED NOT NULL,
            user_id BIGINT(20) UNSIGNED NOT NULL,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            
            PRIMARY KEY  (id),
            KEY card_id (card_id),
            KEY user_id (user_id),
            KEY card_user (card_id, user_id)
        ) $charset_collate;";
		dbDelta( $sql );
	}

}
