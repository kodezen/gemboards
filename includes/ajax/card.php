<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\WpOrm\DB;
use ZenBoards\Schemas\CardSchema;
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
                    'id'         => 'integer',
                    'title'      => 'string',
                    'column_id'  => 'integer',
                    'board_id'   => 'integer',
                    'sprint_id'  => 'integer',
                    'sort_order' => 'integer',
                    'due_date'   => 'string',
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
            'archive_card' => [
                'callback' => [$this, 'archive_card'],
                'capability' => 'manage_options',
                'fields' => [
                    'card_id' => 'integer',
                ]
            ],
            'assign_card_users' => [
                'callback' => [$this, 'assign_card_users'],
                'capability' => 'manage_options',
                'fields' => [
                    'card_id' => 'integer',
                    'user_ids' => 'array',
                ]
            ],
            'remove_card_users' => [
                'callback' => [$this, 'remove_card_users'],
                'capability' => 'manage_options',
                'fields' => [
                    'card_id' => 'integer',
                    'user_id' => 'integer',
                ]
            ],
            'get_card_assignees' => [
                'callback' => [$this, 'get_card_assignees'],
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
        $id         = $request['id'] ?? 0; // Optional ID for updates
        $column_id  = $request['column_id'] ?? 0;
        $title      = $request['title'] ?? '';
        $board_id   = $request['board_id'] ?? 0;
        $sort_order = $request['sort_order'] ?? 0;
        $sprint_id  = $request['sprint_id'] ?? 0; // Optional sprint ID
        $due_date   = $request['due_date'] ?? '';

        if (empty($title) || empty($column_id) || empty($board_id) || empty($sort_order)) {
            wp_send_json_error([
                'message' => 'Title, Column Id, Board Id and Sort Order fields are required.'
            ]);
        }

        $task = new DB('posts');

        $task_id = $task->insert([
            'post_title' => $title,
            'post_type' => Helper::BOARD_TASK_POST_TYPE,
            'post_status' => 'publish',
            'post_author' => get_current_user_id(),
        ]);

        $card = new DB(Helper::BOARD_CARD_TABLE_NAME);

        try {
            $card_data = $card->updateOrCreate(
                ['id' => $id],
                [
                    'task_id'    => $task_id,
                    'column_id'  => $column_id,
                    'board_id'   => $board_id,
                    'sort_order' => $sort_order,
                    'due_date'   => $due_date,
                ]
            )->withSchema(CardSchema::class)->toArray() ?? [];

            wp_send_json_success(array_merge($card_data, array_diff_key(get_post($task_id, ARRAY_A), ['ID' => null])));
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to create card: ' . $e->getMessage()
            ]);
            return;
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
            wp_send_json_success(
                $card->findOrFail($card_id)
                    ->withSchema(CardSchema::class)
                    ->toArray() ?? []
            );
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
            wp_send_json_success(
                $card->findOrFail($card_id)
                    ->withSchema(CardSchema::class)
                    ->toArray() ?? []
            );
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
            $card_data = $card->findOrFail($card_id)->withSchema(CardSchema::class)->toArray() ?? [];
            wp_send_json_success($card_data);
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to retrieve card: ' . $e->getMessage()
            ]);
        }
    }

    public function archive_card($request)
    {
        $card_id = $request['card_id'] ?? 0;

        if (empty($card_id)) {
            wp_send_json_error([
                'message' => 'Card ID is required.'
            ]);
        }

        $card = new DB(Helper::BOARD_CARD_TABLE_NAME);

        try {
            $updated = $card->where('id', $card_id)
                ->update(['archived' => true]);
            if ($updated) {
                wp_send_json_success($card->findOrFail($card_id)
                    ->withSchema(CardSchema::class)
                    ->toArray() ?? []);
            } else {
                wp_send_json_error(['message' => 'Failed to archive card.']);
            }
        } catch (\Exception $e) {
            wp_send_json_error([
                'message' => 'Failed to archive card: ' . $e->getMessage()
            ]);
        }
    }

    public function assign_card_users($request)
    {
        $card_id = (int) $request['card_id'] ?? 0;
        $user_ids = json_decode($request['user_ids']) ?? [];

        if (empty($card_id) || !is_array($user_ids)) {
            wp_send_json_error(['message' => 'Card ID and user_ids array are required.']);
        }

        $assignees = new DB(Helper::BOARD_CARD_ASSIGNEES_TABLE_NAME);

        try {
            // $assignees->where('card_id', $card_id)->delete();

            foreach ($user_ids as $user_id) {
                $assignees->insert([
                    'card_id' => $card_id,
                    'user_id' => $user_id,
                ]);
            }

            $assigned_users = array_map(function ($user_id) {
                $user = get_userdata($user_id);
                if (!$user) return null;

                return [
                    'id'     => $user->ID,
                    'name'   => $user->display_name,
                    'avatar' => get_avatar_url($user->ID),
                ];
            }, $user_ids);

            $assigned_users = array_filter($assigned_users);

            wp_send_json_success(array_values($assigned_users));
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Failed to assign users: ' . $e->getMessage()]);
        }
    }

    public function remove_card_users($request)
    {
        $card_id = (int) $request['card_id'] ?? 0;
        $user_id = (int) $request['user_id'] ?? 0;

        if (empty($card_id) || empty($user_id)) {
            wp_send_json_error(['message' => 'Card ID and user_id integer are required.']);
        }

        $assignees = new DB(Helper::BOARD_CARD_ASSIGNEES_TABLE_NAME);

        try {
            $assignees->where('card_id', $card_id)->where('user_id', $user_id)->delete();

            wp_send_json_success([
                'message' => 'Users removed successfully.',
                'user_id' => $user_id
            ]);
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Failed to assign users: ' . $e->getMessage()]);
        }
    }

    public function get_card_assignees($request)
    {
        $card_id = $request['card_id'] ?? 0;

        if (empty($card_id)) {
            wp_send_json_error(['message' => 'Card ID is required.']);
        }

        $assignees = new DB(Helper::BOARD_CARD_ASSIGNEES_TABLE_NAME);

        try {
            $users = $assignees->where('card_id', $card_id)->pluck('user_id');
            wp_send_json_success(['user_ids' => $users]);
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Failed to fetch assignees: ' . $e->getMessage()]);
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
