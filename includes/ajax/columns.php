<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\Orm\DB;
use ZenBoards\Utils\Helper;

if (! defined("ABSPATH")) exit;

class Columns extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'create_column' => [
                'callback' => [$this, 'create_column'],
                'capability' => 'manage_options',
                'fields' => [
                    'id' => 'integer',
                    'title' => 'string',
                    'board_id' => 'integer',
                    'slug' => 'string',
                    'sort_order' => 'integer',
                ]
            ],
            'sort_column_order' => [
                'callback' => [$this, 'sort_column_order'],
                'capability' => 'manage_options',
                'fields' => [
                    'column_id' => 'integer',
                    'sort_order' => 'integer',
                ]
            ],
            'get_column' => [
                'callback' => [$this, 'get_column'],
                'capability' => 'manage_options',
                'fields' => [
                    'board_id' => 'integer',
                ]
            ],
            'delete_column' => [
                'callback' => [$this, 'delete_column'],
                'capability' => 'manage_options',
                'fields' => [
                    'id' => 'integer',
                ]
            ],
        ];
    }

    public function create_column($request)
    {
        $id = $request['id'] ?? 0;
        $title = $request['title'];
        $board_id = $request['board_id'] ?? 0;
        $slug = $request['slug'] ?? '';
        $sort_order = $request['sort_order'] ?? 0;

        if (empty($title) || empty($board_id) || empty($slug)) {
            wp_send_json_error([
                'message' => 'All fields are required.'
            ]);
        }

        $column = new DB(Helper::BOARD_COLUMN_TABLE_NAME);

        try {
            $id = $column->updateOrCreate(
                ['id' => $id],
                [
                    'title' => $title,
                    'board_id' => $board_id,
                    'slug' => $slug,
                    'sort_order' => $sort_order,
                ]
            );
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to create column: ' . $e->getMessage()
            ]);
            return;
        }

        if ($id) {
            wp_send_json_success($column->findOrFail($id));
        } else {
            wp_send_json_error([
                'message' => 'Failed to create column.'
            ]);
        }
    }

    public function sort_column_order($request)
    {
        $column_id = $request['column_id'] ?? 0;
        $sort_order = $request['sort_order'] ?? 0;

        if (empty($board_id) || empty($sort_order)) {
            wp_send_json_error([
                'message' => 'Board ID and sort order are required.'
            ]);
        }

        $column = new DB(Helper::BOARD_COLUMN_TABLE_NAME);

        try {
            $column->where('id', $column_id)
                ->update(['sort_order' => $sort_order]);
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
        $board_id = $request['board_id'] ?? 0;

        if (empty($board_id)) {
            wp_send_json_error([
                'message' => 'Board ID is required.'
            ]);
        }

        $column = new DB(Helper::BOARD_COLUMN_TABLE_NAME);

        try {
            $columns = $column->where('board_id', $board_id)
                ->orderBy('sort_order', 'asc')
                ->get();
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to retrieve columns: ' . $e->getMessage()
            ]);
            return;
        }

        wp_send_json_success($columns);
    }
    public function delete_column($request)
    {
        $id = $request['id'] ?? 0;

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
