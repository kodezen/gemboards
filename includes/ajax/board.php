<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\Orm\DB;
use ZenBoards\Utils\Helper;

if (! defined("ABSPATH")) exit;

class Board extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'create_board' => [
                'callback' => 'create_board',
                'fields' => [
                    'id' => 'integer',
                    'title' => 'string',
                    'board_type' => 'string',
                    'slug' => 'string',
                    'owner_id' => 'integer',
                ]
            ],
            'get_board' => [
                'callback' => 'get_board',
                'fields' => [
                    'id' => 'integer',
                ]
            ],
            'delete_board' => [
                'callback' => 'delete_board',
                'fields' => [
                    'id' => 'integer',
                ]
            ],
        ];
    }

    public function create_board($request)
    {
        $id = $request['id'] ?? 0; // Optional ID for updates
        $title = $request['title'];
        $board_type = $request['board_type'] ?? '';
        $slug = $request['slug'] ?? '';
        $owner_id = $request['owner_id'] ?? 0;

        if (empty($title) || empty($board_type) || empty($slug) || empty($owner_id)) {
            wp_send_json_error([
                'message' => 'All fields are required.'
            ]);
        }

        $board = new DB(Helper::BOARDS_TABLE_NAME);

        try {
            $id = $board->updateOrCreate(
                ['id' => $id],
                [
                    'title' => $title,
                    'board_type' => $board_type,
                    'slug' => $slug,
                    'owner_id' => $owner_id,
                ]
            );
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to create board: ' . $e->getMessage()
            ]);
            return;
        }

        if ($id) {
            wp_send_json_success($board->findOrFail($id));
        } else {
            wp_send_json_error([
                'message' => 'Failed to create board.'
            ]);
        }
    }

    public function get_board($request)
    {
        $id = $request['id'] ?? 0;

        if (empty($id)) {
            wp_send_json_error([
                'message' => 'Board ID is required.'
            ]);
        }

        $board = new DB(Helper::BOARDS_TABLE_NAME);

        try {
            $board_data = $board->findOrFail($id);
            wp_send_json_success($board_data);
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Board not found: ' . $e->getMessage()
            ]);
        }
    }

    public function delete_board($request)
    {
        $id = $request['id'] ?? 0;

        if (empty($id)) {
            wp_send_json_error([
                'message' => 'Board ID is required.'
            ]);
        }

        $board = new DB(Helper::BOARDS_TABLE_NAME);

        try {
            $deleted = $board->where('id', $id)->delete();
            if ($deleted) {
                wp_send_json_success(['message' => 'Board deleted successfully.']);
            } else {
                wp_send_json_error(['message' => 'Failed to delete board.']);
            }
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Error deleting board: ' . $e->getMessage()
            ]);
        }
    }
}
