<?php
namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Query {
    public static function get_board($id) {
        global $wpdb;
        return $wpdb->get_row($wpdb->prepare("SELECT * FROM {$wpdb->prefix}{Helper::BOARDS_TABLE_NAME} WHERE id = %d", $id));
    }
    
    public static function update_board($id, $data) {
        global $wpdb;
        return $wpdb->update("{$wpdb->prefix}{Helper::BOARDS_TABLE_NAME}", $data, ['id' => $id]);
    }
    
    public static function delete_board($id) {
        global $wpdb;
        return $wpdb->delete("{$wpdb->prefix}{Helper::BOARDS_TABLE_NAME}", ['id' => $id]);
    }

    public static function create_column($board_id, $title, $order, $slug) {
        global $wpdb;
        $wpdb->insert("{$wpdb->prefix}{Helper::BOARD_COLUMN_TABLE_NAME}", [
            'board_id' => $board_id,
            'title' => $title,
            'sort_order' => $order,
            'status_slug' => $slug
        ]);
        return $wpdb->insert_id;
    }
    
    public static function create_card($board_id, $column_id, $sprint_id = null, $due_date = null, $sort_order = 0) {
        global $wpdb;
        $wpdb->insert("{$wpdb->prefix}{Helper::BOARD_CARD_TABLE_NAME}", [
            'board_id' => $board_id,
            'column_id' => $column_id,
            'sprint_id' => $sprint_id,
            'due_date' => $due_date,
            'sort_order' => $sort_order
        ]);
        return $wpdb->insert_id;
    }
    
    public static function assign_user_to_card($card_id, $user_id) {
        global $wpdb;
        $wpdb->insert("{$wpdb->prefix}{Helper::BOARD_CARD_ASSIGNEES_TABLE_NAME}", [
            'card_id' => $card_id,
            'user_id' => $user_id
        ]);
    }
    
    public static function create_sprint($board_id, $title, $start_date = null, $end_date = null) {
        global $wpdb;
        $wpdb->insert("{$wpdb->prefix}{Helper::BOARD_SPRINTS_TABLE_NAME}", [
            'board_id' => $board_id,
            'title' => $title,
            'start_date' => $start_date,
            'end_date' => $end_date
        ]);
        return $wpdb->insert_id;
    }
}



