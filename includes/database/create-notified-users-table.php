<?php

namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ZenBoards\Utils\Helper;

class CreateNotifiedUsersTable {
	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . Helper::BOARDS_NOTIFIED_USER_TABLE;
		$sql = "CREATE TABLE $table_name (
				id            BIGINT AUTO_INCREMENT,
				from_user_id  BIGINT UNSIGNED NULL,
				to_user_id    BIGINT UNSIGNED NOT NULL, 
				notification_id BIGINT NULL,
				is_read       TINYINT(1) DEFAULT 0,
				created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (id),
				KEY idx_ntf_usr (from_user_id, to_user_id, notification_id,  is_read)
		) $charset_collate;";
		dbDelta( $sql );
	}
}
