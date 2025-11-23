<?php

namespace ZenBoards\Database;

if (! defined('ABSPATH')) exit;

use ZenBoards\Utils\Helper;

class CreateTaskChecklistTable {
    public static function up($prefix, $charset_collate) {
        $table_name = $prefix . Helper::BOARD_CHECKLISTS_TABLE_NAME;
        $sql = "CREATE TABLE IF NOT EXISTS $table_name (
            id BIGINT(20) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            checklist_group_id BIGINT(20) UNSIGNED NOT NULL,
            task_id BIGINT(20) UNSIGNED NOT NULL,
            label TEXT NOT NULL,
            is_checked TINYINT(1) DEFAULT 0,
            sort_order INT DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) $charset_collate;";
        dbDelta($sql);
    }
}
