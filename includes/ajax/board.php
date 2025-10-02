<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\WpOrm\DB;
use ZenBoards\Schemas\BoardSchema;
use ZenBoards\Utils\Helper;

if (! defined("ABSPATH")) exit;

class Board extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'create_board' => [
                'callback' => [$this, 'create_board'],
                'capability' => 'manage_options',
                'fields' => [
                    'id' => 'integer',
                    'board_title' => 'string',
                    'board_slug' => 'string',
                    'board_type' => 'string',
                    'owner_id' => 'integer',
                    'project_id' => 'integer',
                    'folder_id' => 'integer',
                    'board_icon_color' => 'string',
                    'is_private' => 'boolean',
                ]
            ],
            'get_board' => [
                'callback' => [$this, 'get_board'],
                'capability' => 'manage_options',
                'fields' => [
                    'id' => 'integer',
                ]
            ],
            'get_boards' => [
                'callback' => [$this, 'get_boards'],
                'capability' => 'manage_options',
            ],
            'close_board' => [
                'callback' => [$this, 'close_board'],
                'capability' => 'manage_options',
                'fields' => [
                    'id' => 'integer',
                ]
            ],
            'delete_board' => [
                'callback' => [$this, 'delete_board'],
                'capability' => 'manage_options',
                'fields' => [
                    'id' => 'integer',
                ]
            ],
        ];
    }

    public function create_board($request)
    {
        $id = $request['id'] ?? 0;
        $title = $request['board_title'];
        $board_type = $request['board_type'] ?? '';
        $slug = $request['board_slug'] ?? '';
        $owner_id = $request['owner_id'] ?? get_current_user_id();
        $project_id = $request['project_id'] ?? 0;
        $folder_id  = $request['folder_id'] ?? null;
        $icon_color = $request['board_icon_color'] ?? '';
        $is_private = $request['is_private'] ?? false;

        if (empty($title) || empty($board_type) || empty($slug) || empty($owner_id) || empty($project_id)) {
            wp_send_json_error([
                'message' => 'All fields are required.'
            ]);
        }

        $board = new DB(Helper::BOARDS_TABLE_NAME);

        try {
            $data = $board->updateOrCreate(
                ['id' => $id],
                [
                    'title'      => $title,
                    'board_type' => $board_type,
                    'slug'       => $slug,
                    'owner_id'   => $owner_id,
                    'project_id' => $project_id,
                    'folder_id'  => $folder_id,
                    'icon_color' => $icon_color,
                    'is_private' => $is_private
                ]
            );

            wp_send_json_success($data->withSchema(BoardSchema::class)->toArray() ?? []);
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed: ' . $e->getMessage()
            ]);
            return;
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
            wp_send_json_success($board_data->withSchema(BoardSchema::class)->toArray() ?? []);
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Board not found: ' . $e->getMessage()
            ]);
        }
    }

    public function get_boards($request)
    {
        $board = new DB(Helper::BOARDS_TABLE_NAME);

        try {
            $boards = $board->get()->withSchema(BoardSchema::class)->toArray();
            wp_send_json_success($boards ?? []);
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Error fetching boards: ' . $e->getMessage()
            ]);
        }
    }

    public function close_board($request)
    {
        $id = $request['id'] ?? 0;

        if (empty($id)) {
            wp_send_json_error([
                'message' => 'Board ID is required.'
            ]);
        }

        $board = new DB(Helper::BOARDS_TABLE_NAME);

        try {
            $updated = $board->where('id', $id)->update(['board_status' => 'closed']);
            if ($updated) {
                wp_send_json_success(['message' => 'Board closed successfully.']);
            } else {
                wp_send_json_error(['message' => 'Failed to close board.']);
            }
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Error closing board: ' . $e->getMessage()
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
            $deleted = $board->where('id', '=', $id)->delete();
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
