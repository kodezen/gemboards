<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\WpOrm\DB;
use ZenBoards\Schemas\BoardSchema;
use ZenBoards\Utils\Helper;

if (! defined("ABSPATH")) exit;

class CardMembers extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'assign_card' => [
                'callback' => [$this, 'assign_card'],
                'capability' => 'manage_options',
                'fields' => [
                    'card_id' => 'integer',
                    'user_id' => 'integer',
                ]
            ],
        ];
    }

    public function assign_card($request)
    {
        $card_id = $request['card_id'] ?? 0;
        $user_id = $request['user_id'] ?? 0;

        if (empty($card_id) || empty($user_id)) {
            wp_send_json_error([
                'message' => 'Card ID and User ID are required.',
                'status' => 400
            ]);
        }

        // $card_ids = maybe_unserialize(get_user_meta($user_id, Helper::USER_CARD_IDS_META_KEY, true));

        // if( !is_array($card_ids) ) {
        //     $card_ids = [];
        // }
        // if (in_array($card_id, $card_ids)) {
        //     wp_send_json_error([
        //         'message' => 'User is already a member of this card.',
        //         'status' => 400
        //     ]);
        // }
        // $card_ids[] = $card_id;
        // update_user_meta($user_id, Helper::USER_BOARD_IDS_META_KEY, $card_ids);

        // $user = get_userdata($user_id);
       
        // $member = [
        //     'id'         => $user->ID,
        //     'name'       => $user->display_name,
        //     'email'      => $user->user_email,
        //     'avatar'     => get_avatar_url($user->ID),
        // ];

        // wp_send_json_success($member);
    }
}
