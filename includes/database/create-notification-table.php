<?php

namespace ZenBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ZenBoards\Utils\Helper;

class CreateNotificationTable {
	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . Helper::BOARDS_NOTIFICATION_TABLE;
		$sql = "CREATE TABLE $table_name (
				id            BIGINT AUTO_INCREMENT,
				board_id      BIGINT NULL,
				task_id       BIGINT NULL,
				object_id     BIGINT NULL,
				object_type   VARCHAR(100) NULL,
				event_type    VARCHAR(100) NULL,
				message       LONGTEXT,
                meta          longtext,
				created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (id),
				KEY idx_ntf ( board_id, task_id, event_type(50), is_read, object_id)
		) $charset_collate;";
		dbDelta( $sql );
	}
}
