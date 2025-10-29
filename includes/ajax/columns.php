<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\WpOrm\DB;
use ZenBoards\Schemas\ColumnSchema;
use ZenBoards\Utils\Helper;

if (! defined("ABSPATH")) exit;

class Columns extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'create_column' => [
                'callback' => [$this, 'create_column'],
                'permission' => 'manage_boards',
                'fields' => [
                    'id' => 'integer',
                    'column_title' => 'string',
                    'board_id' => 'integer',
                    'column_slug' => 'string',
                    'sort_order' => 'integer',
                ]
            ],
            'sort_column_order' => [
                'callback' => [$this, 'sort_column_order'],
                'permission' => 'manage_boards',
                'fields' => [
                    'column_id' => 'integer',
                    'sort_order' => 'integer',
                ]
            ],
            'get_column' => [
                'callback' => [$this, 'get_column'],
                'permission' => 'manage_boards',
                'fields' => [
                    'column_id' => 'integer',
                ]
            ],
            'get_columns' => [
                'callback' => [$this, 'get_columns'],
                'permission' => 'manage_boards',
                'fields' => [
                    'board_id' => 'integer', // Optional, can be used to filter columns by board
                ]
            ],
            'delete_column' => [
                'callback' => [$this, 'delete_column'],
                'permission' => 'manage_boards',
                'fields' => [
                    'column_id' => 'integer',
                ]
            ],
        ];
    }

    public function create_column($request)
    {
        $id = $request['id'] ?? 0;
        $title = $request['column_title'];
        $board_id = $request['board_id'] ?? 0;
        $slug = $request['column_slug'] ?? '';
        $sort_order = $request['sort_order'] ?? 0;

        if (empty($title) || empty($board_id) || empty($slug)) {
            wp_send_json_error([
                'message' => 'All fields are required.'
            ]);
        }

        $column = new DB(Helper::BOARD_COLUMN_TABLE_NAME);

        try {
            $data = $column->updateOrCreate(
                ['id' => $id],
                [
                    'title' => $title,
                    'board_id' => $board_id,
                    'slug' => $slug,
                    'sort_order' => $sort_order,
                ]
            );
            wp_send_json_success($data->withSchema(ColumnSchema::class)->toArray());
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to create column: ' . $e->getMessage()
            ]);
            return;
        }
    }

    public function sort_column_order($request)
    {
        $column_id = $request['column_id'] ?? 0;
        $sort_order = $request['sort_order'] ?? 0;

        if (empty($column_id) || empty($sort_order)) {
            wp_send_json_error([
                'message' => 'column ID and sort order are required.'
            ]);
        }

        $column = new DB(Helper::BOARD_COLUMN_TABLE_NAME);

        try {
            $column->where('id', $column_id)
                ->update(['sort_order' => $sort_order]);

            wp_send_json_success($column->findOrFail($column_id)
                // ->withSchema(ColumnSchema::class) thrwos WP core error as one of the value is being sanitized as null
                ->toArray()
            );
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to sort columns: ' . $e->getMessage()
            ]);
            return;
        }

        wp_send_json_success(['message' => 'Columns sorted successfully.']);
    }



    public function get_column($request)
    {
        $column_id = $request['column_id'] ?? 0;

        if (empty($column_id)) {
            wp_send_json_error([
                'message' => 'Board ID is required.'
            ]);
        }

        $column = new DB(Helper::BOARD_COLUMN_TABLE_NAME);

        try {
            $columns = $column->findOrFail($column_id)
                ->withSchema(ColumnSchema::class)
                ->toArray();
            wp_send_json_success($columns);
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to retrieve columns: ' . $e->getMessage()
            ]);
            return;
        }
    }

    public function get_columns($request)
    {
        $board_id = $request['board_id'] ?? 0;

        $column = new DB(Helper::BOARD_COLUMN_TABLE_NAME);

        if($board_id) {
            $column->where('board_id', $board_id);
        }

        try {
            $columns = $column->get()
                ->withSchema(ColumnSchema::class)
                ->toArray();
            wp_send_json_success($columns);
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to retrieve columns: ' . $e->getMessage()
            ]);
            return;
        }
    }

    public function delete_column($request)
    {
        $id = $request['column_id'] ?? 0;

        if (empty($id)) {
            wp_send_json_error([
                'message' => 'Column ID is required.'
            ]);
        }

        $column = new DB(Helper::BOARD_COLUMN_TABLE_NAME);

        try {
            $column->where('id', $id)->delete();
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to delete column: ' . $e->getMessage()
            ]);
            return;
        }

        wp_send_json_success(['message' => 'Column deleted successfully.']);
    }
}
