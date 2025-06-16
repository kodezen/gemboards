<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\Orm\DB;
use ZenBoards\Utils\Helper;

if (! defined("ABSPATH")) exit;

class Card extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'create_card' => [
                'callback' => [$this, 'create_card'],
                'capability' => 'manage_options',
                'fields' => [
                    'id' => 'integer', // Optional ID for updates
                    'column_id' => 'integer',
                    'board_id' => 'integer',
                    'sort_order' => 'integer',
                    'due_date' => 'string',
                ]
            ],
            'card_assignee' => [
                'callback' => [$this, 'card_assignee'],
                'capability' => 'manage_options',
                'fields' => [
                    'card_id' => 'integer',
                    'user_id' => 'integer',
                ]
            ],
            'remove_card_assignee' => [
                'callback' => [$this, 'remove_card_assignee'],
                'capability' => 'manage_options',
                'fields' => [
                    'card_id' => 'integer',
                    'user_id' => 'integer',
                ]
            ],
            'move_card' => [
                'callback' => [$this, 'move_card'],
                'capability' => 'manage_options',
                'fields' => [
                    'card_id' => 'integer',
                    'column_id' => 'integer',
                ]
            ],
            'sort_card_order' => [
                'callback' => [$this, 'sort_card_order'],
                'capability' => 'manage_options',
                'fields' => [
                    'card_id' => 'integer',
                    'sort_order' => 'integer',
                ]
            ],
            'get_card' => [
                'callback' => [$this, 'get_card'],
                'capability' => 'manage_options',
                'fields' => [
                    'card_id' => 'integer',
                ]
            ],
            'delete_card' => [
                'callback' => [$this, 'delete_card'],
                'capability' => 'manage_options',
                'fields' => [
                    'card_id' => 'integer',
                ]
            ],
        ];
    }

    public function create_card($request)
    {
        $id = $request['id'] ?? 0; // Optional ID for updates
        $column_id = $request['column_id'] ?? 0;
        $board_id = $request['board_id'] ?? 0;
        $slug = $request['slug'] ?? '';
        $sort_order = $request['sort_order'] ?? 0;
        $due_date = $request['due_date'] ?? '';

        if (empty($column_id) || empty($board_id) || empty($slug)) {
            wp_send_json_error([
                'message' => 'All fields are required.'
            ]);
        }

        $card = new DB(Helper::BOARD_CARD_TABLE_NAME);

        try {
            $id = $card->updateOrCreate(
                ['id' => $id],
                [
                    'column_id' => $column_id,
                    'board_id' => $board_id,
                    'sort_order' => $sort_order,
                    'due_date' => $due_date,
                    'slug' => $slug,
                ]
            );
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to create card: ' . $e->getMessage()
            ]);
            return;
        }

        if ($id) {
            wp_send_json_success($card->findOrFail($id));
        } else {
            wp_send_json_error([
                'message' => 'Failed to create card.'
            ]);
        }
    }

    public function card_assignee($request)
    {
        $card_id = $request['card_id'] ?? 0;
        $user_id = $request['user_id'] ?? 0;

        if (empty($card_id) || empty($user_id)) {
            wp_send_json_error([
                'message' => 'Card ID and User ID are required.'
            ]);
        }

        $card_assignee = new DB(Helper::BOARD_CARD_ASSIGNEES_TABLE_NAME);
        try {
            $id = $card_assignee->insert([
                'card_id' => $card_id,
                'user_id' => $user_id,
            ]);
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to assign user to card: ' . $e->getMessage()
            ]);
            return;
        }
        if ($id) {
            wp_send_json_success($card_assignee->findOrFail($id));
        } else {
            wp_send_json_error([
                'message' => 'Failed to assign user to card.'
            ]);
        }
    }

    public function remove_card_assignee($request)
    {
        $card_id = $request['card_id'] ?? 0;
        $user_id = $request['user_id'] ?? 0;

        if (empty($card_id) || empty($user_id)) {
            wp_send_json_error([
                'message' => 'Card ID and User ID are required.'
            ]);
        }

        $card_assignee = new DB(Helper::BOARD_CARD_ASSIGNEES_TABLE_NAME);

        try {
            $deleted = $card_assignee->where('user_id', $user_id)
                ->where('card_id', $card_id)
                ->delete();
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to remove user from card: ' . $e->getMessage()
            ]);
            return;
        }
        if ($deleted) {
            wp_send_json_success([
                'message' => 'User removed from card successfully.'
            ]);
        } else {
            wp_send_json_error([
                'message' => 'Failed to remove user from card.'
            ]);
        }
    }

    public function move_card($request)
    {
        $card_id = $request['card_id'] ?? 0;
        $column_id = $request['column_id'] ?? 0;

        if (empty($card_id) || empty($column_id)) {
            wp_send_json_error([
                'message' => 'Card ID and Column ID are required.'
            ]);
        }

        $card = new DB(Helper::BOARD_CARD_TABLE_NAME);

        try {
            $updated = $card->where('id', $card_id)
                ->update(['column_id' => $column_id]);
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to move card: ' . $e->getMessage()
            ]);
            return;
        }
        if ($updated) {
            wp_send_json_success($card->findOrFail($card_id));
        } else {
            wp_send_json_error([
                'message' => 'Failed to move card.'
            ]);
        }
    }

    public function sort_card_order($request)
    {
        $card_id = $request['card_id'] ?? 0;
        $sort_order = $request['sort_order'] ?? 0;

        if (empty($card_id) || empty($sort_order)) {
            wp_send_json_error([
                'message' => 'Card ID and Sort Order are required.'
            ]);
        }

        $card = new DB(Helper::BOARD_CARD_TABLE_NAME);

        try {
            $updated = $card->where('id', $card_id)
                ->update(['sort_order' => $sort_order]);
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to sort card order: ' . $e->getMessage()
            ]);
            return;
        }
        if ($updated) {
            wp_send_json_success($card->findOrFail($card_id));
        } else {
            wp_send_json_error([
                'message' => 'Failed to sort card order.'
            ]);
        }
    }

    public function get_card($request)
    {
        $card_id = $request['card_id'] ?? 0;

        if (empty($card_id)) {
            wp_send_json_error([
                'message' => 'Card ID is required.'
            ]);
        }

        $card = new DB(Helper::BOARD_CARD_TABLE_NAME);

        try {
            $card_data = $card->findOrFail($card_id);
            wp_send_json_success($card_data);
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to retrieve card: ' . $e->getMessage()
            ]);
        }
    }

    public function delete_card($request)
    {
        $card_id = $request['card_id'] ?? 0;

        if (empty($card_id)) {
            wp_send_json_error([
                'message' => 'Card ID is required.'
            ]);
        }

        $card = new DB(Helper::BOARD_CARD_TABLE_NAME);

        try {
            $deleted = $card->where('id', $card_id)->delete();
            if ($deleted) {
                wp_send_json_success(['message' => 'Card deleted successfully.']);
            } else {
                wp_send_json_error(['message' => 'Failed to delete card.']);
            }
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to delete card: ' . $e->getMessage()
            ]);
        }
    }
}
