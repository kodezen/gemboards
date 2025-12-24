<?php

namespace ZemBoards\Database;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ZemBoards\Utils\Helper;

class CreateFoldersTable {

	public static function up( $prefix, $charset_collate ) {
		$table_name = $prefix . Helper::FOLDERS_TABLE_NAME;
		$sql        = "CREATE TABLE IF NOT EXISTS $table_name (
            id BIGINT(20) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            project_id BIGINT(20) UNSIGNED NOT NULL,
            parent_id BIGINT(20) UNSIGNED DEFAULT NULL,
            title VARCHAR(255) NOT NULL,
            is_private BOOLEAN DEFAULT FALSE,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) $charset_collate;";
		dbDelta( $sql );
	}

}
