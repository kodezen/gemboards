<?php

namespace ZenBoards\API;

use ZenBoards\Orm\DB;
use ZenBoards\Utils\Helper;
use ZenBoards\Schemas\CardSchema;

class CardRestField
{
    public static function register()
    {
        register_rest_field('zenboards_task', 'card_data', [
            'get_callback'    => [self::class, 'get_card_data'],
            'update_callback' => [self::class, 'update_card_data'],
            'schema' => [
                'description' => 'Board/Card metadata for ZenBoards task',
                'type' => 'object',
                'context' => ['view', 'edit'],
                'properties' => [
                    'board_id' => ['type' => 'integer'],
                    'column_id' => ['type' => 'integer'],
                    'sprint_id' => ['type' => 'integer'],
                    'sort_order' => ['type' => 'integer'],
                    'archived' => ['type' => 'boolean'],
                    'due_date' => ['type' => 'string', 'format' => 'date'],
                ],
            ],
        ]);
    }

    public static function get_card_data(array $post)
    {
        $db = new (Helper::BOARD_CARD_TABLE_NAME);

        return $db->where('task_id', $post['id'])
                  ->withSchema(CardSchema::class)
                  ->first() ?? (object)[];
    }

    public static function update_card_data($value, $post)
    {
        if (!is_array($value) || $post->post_type !== 'zenboards_task') {
            return;
        }

        $db = new DB(Helper::BOARD_CARD_TABLE_NAME);
        $task_id = $post->ID;

        $card_id      = intval($value['card_id'] ?? 0);
        $board_id     = intval($value['board_id'] ?? 0);
        $column_id    = intval($value['column_id'] ?? 0);
        $sprint_id    = intval($value['sprint_id'] ?? 0);
        $sort_order   = intval($value['sort_order'] ?? 0);
        $archived     = intval($value['archived'] ?? 0);
        $started_date = sanitize_text_field($value['started_date'] ?? null);
        $due_date     = sanitize_text_field($value['due_date'] ?? null);

        $data = [
            'task_id'      => $task_id,
            'board_id'     => $board_id,
            'column_id'    => $column_id,
            'sprint_id'    => $sprint_id,
            'sort_order'   => $sort_order,
            'archived'     => $archived,
            'started_date' => $started_date,
            'due_date'     => $due_date,
        ];

        // If card_id is passed, use it to update; otherwise use task_id
        if ($card_id) {
            $result = $db->updateOrCreate(['id' => $card_id], $data);
        } else {
            $result = $db->updateOrCreate(['task_id' => $task_id], $data);
        }

        return $result->withSchema(CardSchema::class)->toArray() ?? [];
    }
}
