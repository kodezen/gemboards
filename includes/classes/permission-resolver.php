<?php

namespace ZenBoards\Classes;

use ZenBoards\Settings\Base;
use ZenBoards\Utils\Helper;

if (! defined('ABSPATH')) exit;

class PermissionResolver {

    public static function can($permissionKey, array $request, $user_id = null): bool {
        $user_id = $user_id ?: get_current_user_id();
        if (! $user_id) return false;

        $user = get_userdata($user_id);
        if (
            user_can($user_id, 'manage_options') ||
            in_array('zenboards_admin', (array) $user->roles, true)
        ) {
            return true;
        }

        $project_id = self::resolve_project_context($request);
        if (! $project_id) return false;

        global $wpdb;

        $table = $wpdb->prefix . Helper::PERMISSIONS_TABLE_NAME;
        $role = $wpdb->get_var($wpdb->prepare(
            "SELECT role FROM $table WHERE user_id = %d AND object_id = %d AND object_type = 'project' LIMIT 1",
            $user_id,
            $project_id
        ));

        if (! $role) return false;

        $settings = Base::get_settings_saved_data();
        $matrix = $settings['permissions'][$permissionKey] ?? [];

        return ! empty($matrix[$role]);
    }

    private static function resolve_project_context(array $request): ?int {
        global $wpdb;

        if (! empty($request['project_id'])) {
            return (int) $request['project_id'];
        }

        if (! empty($request['board_id'])) {
            $table = $wpdb->prefix . Helper::BOARDS_TABLE_NAME;
            $project_id = $wpdb->get_var(
                $wpdb->prepare("SELECT project_id FROM {$table} WHERE id = %d LIMIT 1", (int) $request['board_id'])
            );
            if ($project_id) return (int) $project_id;
        }

        if (! empty($request['column_id'])) {
            $column_table = $wpdb->prefix . Helper::BOARD_COLUMN_TABLE_NAME;
            $board_table  = $wpdb->prefix . Helper::BOARDS_TABLE_NAME;
            $project_id   = $wpdb->get_var(
                $wpdb->prepare("
                    SELECT b.project_id
                    FROM {$column_table} c
                    INNER JOIN {$board_table} b ON b.id = c.board_id
                    WHERE c.id = %d
                    LIMIT 1
                ", (int) $request['column_id'])
            );
            if ($project_id) return (int) $project_id;
        }

        if (! empty($request['card_id'])) {
            $card_table  = $wpdb->prefix . Helper::BOARD_CARD_TABLE_NAME;
            $board_table = $wpdb->prefix . Helper::BOARDS_TABLE_NAME;
            $project_id  = $wpdb->get_var(
                $wpdb->prepare("
                    SELECT b.project_id
                    FROM {$card_table} c
                    INNER JOIN {$board_table} b ON b.id = c.board_id
                    WHERE c.id = %d
                    LIMIT 1
                ", (int) $request['card_id'])
            );
            if ($project_id) return (int) $project_id;
        }

        if (! empty($request['folder_id'])) {
            $table = $wpdb->prefix . Helper::FOLDERS_TABLE_NAME;
            $project_id = $wpdb->get_var(
                $wpdb->prepare("SELECT project_id FROM {$table} WHERE id = %d LIMIT 1", (int) $request['folder_id'])
            );
            if ($project_id) return (int) $project_id;
        }

        if (! empty($request['task_id'])) {
            $card_table  = $wpdb->prefix . Helper::BOARD_CARD_TABLE_NAME;
            $board_table = $wpdb->prefix . Helper::BOARDS_TABLE_NAME;
            $project_id  = $wpdb->get_var(
                $wpdb->prepare("
                    SELECT b.project_id
                    FROM {$card_table} c
                    INNER JOIN {$board_table} b ON b.id = c.board_id
                    WHERE c.task_id = %d
                    LIMIT 1
                ", (int) $request['task_id'])
            );
            if ($project_id) return (int) $project_id;
        }

        if (! empty($request['id'])) {
            $possible_tables = [
                Helper::BOARDS_TABLE_NAME,
                Helper::FOLDERS_TABLE_NAME,
                Helper::PROJECTS_TABLE_NAME,
            ];

            foreach ($possible_tables as $table_name) {
                $table = $wpdb->prefix . $table_name;
                $column_exists = $wpdb->get_var("SHOW COLUMNS FROM {$table} LIKE 'project_id'");
                if ($column_exists) {
                    $project_id = $wpdb->get_var(
                        $wpdb->prepare("SELECT project_id FROM {$table} WHERE id = %d LIMIT 1", (int) $request['id'])
                    );
                    if ($project_id) return (int) $project_id;
                }
            }
        }

        return null;
    }
}
