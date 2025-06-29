<?php

namespace ZenBoards\API;

use ZenBoards\Utils\Helper;

if( !defined('ABSPATH') ) {
    exit; // Exit if accessed directly
}

class CardManager
{
    public static function register_hooks()
    {
        add_action('save_post_zenboards_task', [self::class, 'save_card_data'], 10, 3);
        add_action('before_delete_post', [self::class, 'delete_card_data']);
    }

    public static function save_card_data($post_id, $post, $update)
    {
        if (wp_is_post_revision($post_id)) return;
        
        global $wpdb;
        $table = $wpdb->prefix . Helper::BOARD_CARD_TABLE_NAME;

        $board_id   = intval($_POST['board_id'] ?? get_post_meta($post_id, 'board_id', true));
        $column_id  = intval($_POST['column_id'] ?? get_post_meta($post_id, 'column_id', true));
        $sprint_id  = intval($_POST['sprint_id'] ?? get_post_meta($post_id, 'sprint_id', true));
        $sort_order = intval($_POST['sort_order'] ?? 0);
        $archived   = intval($_POST['archived'] ?? 0);
        $started_date   = sanitize_text_field($_POST['started_date'] ?? null);
        $due_date   = sanitize_text_field($_POST['due_date'] ?? null);

        $exists = $wpdb->get_var($wpdb->prepare("SELECT id FROM $table WHERE task_id = %d", $post_id));

        if ($exists) {
            $wpdb->update($table, [
                'board_id'   => $board_id,
                'column_id'  => $column_id,
                'sprint_id'  => $sprint_id,
                'sort_order' => $sort_order,
                'archived'   => $archived,
                'started_date' => $started_date,
                'due_date'   => $due_date,
            ], ['task_id' => $post_id]);
        } else {
            $wpdb->insert($table, [
                'task_id'    => $post_id,
                'board_id'   => $board_id,
                'column_id'  => $column_id,
                'sprint_id'  => $sprint_id,
                'sort_order' => $sort_order,
                'archived'   => $archived,
                'started_date' => $started_date,
                'due_date'   => $due_date,
            ]);
        }
    }

    public static function delete_card_data($post_id)
    {
        if (get_post_type($post_id) !== 'zenboards_task') return;

        global $wpdb;
        $wpdb->delete($wpdb->prefix . 'zenboards_cards', ['task_id' => $post_id]);
    }
}
