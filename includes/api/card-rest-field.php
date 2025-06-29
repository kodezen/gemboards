<?php

namespace ZenBoards\API;

class CardRestField
{
    public static function register()
    {
        register_rest_field('zenboards_task', 'card_data', [
            'get_callback' => [self::class, 'get_card_data'],
            'schema' => null,
        ]);
    }

    public static function get_card_data($post)
    {
        global $wpdb;
        $table = $wpdb->prefix . 'zenboards_cards';

        return $wpdb->get_row(
            $wpdb->prepare("SELECT * FROM $table WHERE task_id = %d", $post['id']),
            ARRAY_A
        );
    }
}
