<?php

namespace ZenBoards\API;

use WP_Post;
use WP_REST_Request;
use ZenBoards\WpOrm\DB;
use ZenBoards\Utils\Helper;
use ZenBoards\Schemas\CardSchema;

class CardRestField
{
    public static function register()
    {
        register_rest_field('zenboards_task', 'card_data', [
            'get_callback' => [self::class, 'get_card_data'],
            'schema' => [
                'description' => 'Board/Card metadata for ZenBoards task',
                'type' => 'object',
                'context' => ['view', 'edit'],
                'properties' => [
                    'task_id'     => ['type' => 'integer'],
                    'board_id'     => ['type' => 'integer'],
                    'column_id'    => ['type' => 'integer'],
                    'sprint_id'    => ['type' => 'integer'],
                    'sort_order'   => ['type' => 'integer'],
                    'archived'     => ['type' => 'boolean'],
                    'due_date'     => ['type' => 'string', 'format' => 'date'],
                    'priority' => [
                        'type' => 'array',
                        'items' => ['type' => 'object'],
                    ],
                    'labels' => [
                        'type' => 'array',
                        'items' => ['type' => 'object'],
                    ],
                ],
            ],
        ]);

        add_action('rest_after_insert_zenboards_task', [self::class, 'save_card_data'], 10, 3);
    }

    public static function get_card_data(array $post)
    {
        $task_id = $post['id'];

        $db = new DB(Helper::BOARD_CARD_TABLE_NAME);
        $row = $db->where('task_id', $task_id)->first();

        if (! $row) {
            return (object)[];
        }

        $card_data = $row->withSchema(CardSchema::class)->toArray();

        // Fetch taxonomies
        $priority = get_the_terms($task_id, ZENBOARDS_PLUGIN_SLUG . '_priority') ?: [];
        $labels = get_the_terms($task_id, ZENBOARDS_PLUGIN_SLUG . '_label') ?: [];

        // Normalize taxonomy output
        $normalize_terms = function ($terms) {
            return array_map(function ($term) {
                return [
                    'id'    => (int) $term->term_id,
                    'name'  => $term->name,
                    'slug'  => $term->slug,
                ];
            }, $terms);
        };

        $card_data['priority']    = $normalize_terms($priority);
        $card_data['labels']      = $normalize_terms($labels);

        return $card_data;
    }


    public static function save_card_data(WP_Post $post, WP_REST_Request $request, bool $creating)
    {
        if ($post->post_type !== 'zenboards_task') {
            return;
        }

        $card_data = $request->get_param('card_data');
        if (!is_array($card_data)) {
            return;
        }

        $db = new DB(Helper::BOARD_CARD_TABLE_NAME);
        $task_id = $post->ID;

        $card_id      = intval($card_data['card_id'] ?? 0);
        $board_id     = intval($card_data['board_id'] ?? 0);
        $column_id    = intval($card_data['column_id'] ?? 0);
        $sprint_id    = intval($card_data['sprint_id'] ?? 0);
        $sort_order   = intval($card_data['sort_order'] ?? 0);
        $archived     = intval($card_data['archived'] ?? 0);
        // $started_date = sanitize_text_field($card_data['started_date'] ?? null);
        $due_date     = sanitize_text_field($card_data['due_date'] ?? null);

        $data = [
            'task_id'      => $task_id,
            'board_id'     => $board_id,
            'column_id'    => $column_id,
            'sprint_id'    => $sprint_id,
            'sort_order'   => $sort_order,
            'archived'     => $archived,
            // 'started_date' => $started_date,
            'due_date'     => $due_date,
        ];

        if ($card_id) {
            $db->updateOrCreate(['id' => $card_id], $data);
        } else {
            $db->updateOrCreate(['task_id' => $task_id], $data);
        }
    }
}
