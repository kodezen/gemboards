<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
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
             'get_user' => [ //@TODO: Remove this after implementing API to get all users
                'callback'    => [$this, 'get_user'],
                'capability'  => 'manage_options',
                'fields'      => [
                    'email' => 'string',
                ],
            ],
        ];
    }

    public function get_user($request) //@TODO: Remove this after implementing API to get all users
    {
        $email = $request['email'];
        
        if (!$email) {
            wp_send_json_error("Email is required");
        }

        $args = [
            'number'       => -1,
        ];

        $users = get_users($args);

        $matched_user = null;

        foreach ($users as $user) {
            if (strtolower($user->user_email) === strtolower($email)) {
                $matched_user = $user;
                break;
            }
        }

        if (!$matched_user) {
            wp_send_json_error("User not found");
        }

        $user_data = [
            'ID'       => $matched_user->ID,
            'username' => $matched_user->user_login,
            'email'    => $matched_user->user_email,
            'name'     => $matched_user->display_name,
            'role'     => $matched_user->roles,
            'avatar'   => get_avatar_url($matched_user->ID),
        ];

        wp_send_json_success($user_data);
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

        $user = get_userdata($user_id);
       
        $member = [
            'id'         => $user->ID,
            'name'       => $user->display_name,
            'email'      => $user->user_email,
            'avatar'     => get_avatar_url($user->ID),
        ];
        do_action( 'zenboard/board/member/assigned', $board_id, $user->ID );
        wp_send_json_success($member);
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
            'fields' => 'all'
        ]);

        $members = [];
        foreach ($users as $user) {
            $board_ids = maybe_unserialize(get_user_meta($user->ID, Helper::USER_BOARD_IDS_META_KEY, true));
            if (is_array($board_ids) && in_array($board_id, $board_ids)) {
            $members[] = [
                'id'        => $user->ID,
                'name'      => $user->display_name,
                'email'     => $user->user_email,
                'avatar'    => get_avatar_url($user->ID),
            ];
            }
        }

        if (empty($members )) {
            wp_send_json_success([]);
        }

        wp_send_json_success($members );
    }

    public function remove_member($request)
    {
        $board_id = (int) $request['board_id'] ?? 0;
        $user_id = (int) $request['user_id'] ?? 0;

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

        do_action( 'zenboard/board/member/removed', $board_id, $user_id );
        wp_send_json_success([
            'message' => 'Member removed successfully.',
            'status' => 200,
            'user_id' => $user_id
        ]);
    }
}
