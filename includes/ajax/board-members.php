<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\Orm\DB;
use ZenBoards\Schemas\BoardSchema;
use ZenBoards\Utils\Helper;

if (! defined("ABSPATH")) exit;

class BoardMembers extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'add_member' => [
                'callback' => [$this, 'add_member'],
                'capability' => 'manage_options',
                'fields' => [
                    'board_id' => 'integer',
                    'user_id' => 'integer',
                ]
            ],
            'get_board_members' => [
                'callback' => [$this, 'get_board_members'],
                'capability' => 'manage_options',
                'fields' => [
                    'board_id' => 'integer',
                ]
            ],
            'remove_member' => [
                'callback' => [$this, 'remove_member'],
                'capability' => 'manage_options',
                'fields' => [
                    'board_id' => 'integer',
                    'user_id' => 'integer',
                ]
            ],
        ];
    }

    public function add_member($request)
    {
        $board_id = $request['board_id'] ?? 0;
        $user_id = $request['user_id'] ?? 0;

        if (empty($board_id) || empty($user_id)) {
            wp_send_json_error([
                'message' => 'Board ID and User ID are required.',
                'status' => 400
            ]);
        }

        $board_ids = maybe_unserialize(get_user_meta($user_id, Helper::USER_BOARD_IDS_META_KEY, true));

        if( !is_array($board_ids) ) {
            $board_ids = [];
        }
        if (in_array($board_id, $board_ids)) {
            wp_send_json_error([
                'message' => 'User is already a member of this board.',
                'status' => 400
            ]);
        }
        $board_ids[] = $board_id;
        update_user_meta($user_id, Helper::USER_BOARD_IDS_META_KEY, $board_ids);

        wp_send_json_success([
            'message' => 'Member added successfully.',
            'status' => 200
        ]);
    }

    public function get_board_members($request)
    {
        $board_id = $request['board_id'] ?? 0;

        if (empty($board_id)) {
            wp_send_json_error([
                'message' => 'Board ID is required.',
                'status' => 400
            ]);
        }

        $users = get_users([
            'meta_key' => Helper::USER_BOARD_IDS_META_KEY,
            'fields' => 'ID'
        ]);

        $user_ids = [];
        foreach ($users as $user_id) {
            $board_ids = maybe_unserialize(get_user_meta($user_id, Helper::USER_BOARD_IDS_META_KEY, true));
            if (is_array($board_ids) && in_array($board_id, $board_ids)) {
            $user_ids[] = $user_id;
            }
        }

        if (empty($user_ids)) {
            wp_send_json_success([]);
        }

        wp_send_json_success($user_ids);
    }

    public function remove_member($request)
    {
        $board_id = $request['board_id'] ?? 0;
        $user_id = $request['user_id'] ?? 0;

        if (empty($board_id) || empty($user_id)) {
            wp_send_json_error([
                'message' => 'Board ID and User ID are required.',
                'status' => 400
            ]);
        }

        $board_ids = maybe_unserialize(get_user_meta($user_id, Helper::USER_BOARD_IDS_META_KEY, true));

        if (!is_array($board_ids) || !in_array($board_id, $board_ids)) {
            wp_send_json_error([
                'message' => 'User is not a member of this board.',
                'status' => 400
            ]);
        }

        $board_ids = array_diff($board_ids, [$board_id]);
        update_user_meta($user_id, Helper::USER_BOARD_IDS_META_KEY, $board_ids);

        wp_send_json_success([
            'message' => 'Member removed successfully.',
            'status' => 200
        ]);
    }
}
