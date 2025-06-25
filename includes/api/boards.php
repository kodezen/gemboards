<?php

namespace ZenBoards\API;

if (! defined('ABSPATH')) {
    exit;
}

use WP_REST_Controller;
use WP_REST_Server;
use WP_REST_Request;
use WP_Error;
use ZenBoards\Utils\Helper;

class Boards extends WP_REST_Controller
{
    public static function init()
    {
        $self = new self();
        $self->namespace = 'zenboards/v1';
        $self->rest_base = 'boards';
        add_action('rest_api_init', [$self, 'register_routes']);
    }

    public function register_routes()
    {
        register_rest_route(
            $this->namespace,
            '/' . $this->rest_base,
            [
                [
                    'methods'             => WP_REST_Server::READABLE,
                    'callback'            => [$this, 'get_items'],
                    'permission_callback' => [$this, 'can_view_boards'],
                    'args'                => [],
                    'schema'              => [$this, 'get_collection_schema'],
                ],
            ]
        );

        register_rest_route(
            $this->namespace,
            '/' . $this->rest_base . '/(?P<id>\d+)',
            [
                [
                    'methods'             => WP_REST_Server::READABLE,
                    'callback'            => [$this, 'get_item'],
                    'permission_callback' => [$this, 'can_view_boards'],
                    'args' => [
                        'id' => [
                            'type'        => 'integer',
                            'required'    => true,
                            'description' => __('Board ID', 'zenboards'),
                        ],
                    ],
                    'schema'              => [$this, 'get_item_schema'],
                ],
            ]
        );
    }

    public function get_items($request)
    {
        global $wpdb;

        $prefix       = $wpdb->prefix;
        $boards_table = $prefix . Helper::BOARDS_TABLE_NAME;

        $boards = $wpdb->get_results("SELECT * FROM $boards_table ORDER BY id ASC");

        $items = [];

        foreach ($boards as $board) {
            $board_id  = (int) $board->id;
            $owner_id  = (int) $board->owner_id;
            $created   = new \DateTime($board->created_at, new \DateTimeZone('UTC'));

            // Get users who have this board in their meta
            $user_ids = get_users([
                'fields'    => 'ID',
                'meta_key'  => Helper::USER_BOARD_IDS_META_KEY,
            ]);

            $assignees = [];
            foreach ($user_ids as $user_id) {
                $meta = maybe_unserialize(get_user_meta($user_id, Helper::USER_BOARD_IDS_META_KEY, true));
                if (is_array($meta) && in_array($board_id, $meta)) {
                    $assignees[] = [
                        'id'         => $user_id,
                        'name'       => get_the_author_meta('display_name', $user_id),
                        'avatar_url' => get_avatar_url($user_id, ['size' => 96]),
                    ];
                }
            }

            $items[] = [
                'board_id'           => $board_id,
                'board_title'        => (string) $board->title,
                'board_slug'         => (string) ($board->slug ?? ''),
                'board_type'   => (string) ($board->board_type ?? 'default'),
                'created_at'   => [
                    'date'          => $created->format('Y-m-d H:i:s.u'),
                    'timezone_type' => 3,
                    'timezone'      => 'UTC',
                ],
                'owner_id'     => $owner_id,
                'member_count' => count($assignees),
                'board_assignee'     => $assignees,
            ];
        }

        $schema = $this->get_collection_schema();
        $items  = array_map(fn($item) => $this->cast_with_schema($item, $schema['items']), $items);

        return rest_ensure_response($items);
    }

    public function get_item($request)
    {
        global $wpdb;

        $board_id = (int) $request->get_param('id');
        $prefix   = $wpdb->prefix;

        $boards_table    = $prefix . Helper::BOARDS_TABLE_NAME;
        $columns_table   = $prefix . Helper::BOARD_COLUMN_TABLE_NAME;
        $cards_table     = $prefix . Helper::BOARD_CARD_TABLE_NAME;
        $assignees_table = $prefix . Helper::BOARD_CARD_ASSIGNEES_TABLE_NAME;

        $board = $wpdb->get_row(
            $wpdb->prepare("SELECT id, title FROM $boards_table WHERE id = %d", $board_id)
        );

        if (! $board) {
            return new \WP_Error('not_found', __('Board not found', 'zenboards'), ['status' => 404]);
        }

        $columns = $wpdb->get_results(
            $wpdb->prepare("SELECT id, title FROM $columns_table WHERE board_id = %d ORDER BY sort_order ASC", $board_id)
        );

        $response = [
            'board_id'    => (int) $board->id,
            'board_title' => $board->title,
            'board_type'  => $board->board_type ?? 'default',
            'board_slug'  => $board->slug ?? '',
            'columns'     => [],
        ];

        foreach ($columns as $column) {
            $cards = $wpdb->get_results(
                $wpdb->prepare("SELECT * FROM $cards_table WHERE column_id = %d ORDER BY sort_order ASC", $column->id)
            );

            $card_data = [];

            foreach ($cards as $card) {
                $task_id = (int) $card->task_id;

                if (!get_post($task_id)) {
                    continue;
                }

                $task_title       = get_the_title($task_id);
                $task_description = apply_filters('the_content', get_post_field('post_content', $task_id));
                $start_date       = get_post_meta($task_id, 'start_date', true);
                $end_date         = get_post_meta($task_id, 'end_date', true);
                $time             = get_post_meta($task_id, 'time', true);

                $assignees = $wpdb->get_results(
                    $wpdb->prepare("SELECT user_id FROM $assignees_table WHERE card_id = %d", $card->id)
                );

                $assignee_list = array_map(function ($assignee) {
                    $user_id = (int) $assignee->user_id;
                    return [
                        'id'     => $user_id,
                        'name'   => get_the_author_meta('display_name', $user_id),
                        'avatar' => get_avatar_url($user_id, ['size' => 96]),
                    ];
                }, $assignees);

                $comments = get_comments(['post_id' => $task_id, 'status' => 'approve']);
                $comment_data = array_map(function ($comment) {
                    return [
                        'id'        => (int) $comment->comment_ID,
                        'content'   => $comment->comment_content,
                        'date_time' => get_comment_date('Y-m-d H:i', $comment),
                        'author'    => $comment->comment_author,
                        'avatar'    => get_avatar_url($comment->user_id, ['size' => 96]),
                    ];
                }, $comments);

                // You can replace this with your real activity fetching logic
                $activity_data = []; // Example: from custom DB or meta

                // Attachments placeholder
                $attachments = [
                    'images' => [],
                    'files' => [],
                    'links' => []
                ];

                $card_data[] = [
                    'id'         => (int) $card->id,
                    'column_id'  => (int) $column->id,
                    'board_id'   => (int) $board_id,
                    'task_id'    => $task_id,
                    'title'      => __($task_title, 'zenboards'),
                    'description' => $task_description,
                    'sort_order' => (int) $card->sort_order,
                    'date_time'  => [
                        'startDate' => $start_date,
                        'endDate'   => $end_date,
                        'time'      => $time,
                    ],
                    'assignee'   => $assignee_list,
                    'comments'   => $comment_data,
                    'activity'   => $activity_data,
                    'attachments' => $attachments,
                ];
            }

            $response['columns'][] = [
                'id'    => (int) $column->id,
                'board_id' => (int) $board_id,
                'title' => __($column->title, 'zenboards'),
                'cards' => $card_data,
            ];

        }

        $schema = $this->get_item_schema();
        $response = $this->cast_with_schema($response, $schema);

        return rest_ensure_response($response);
    }

    public function get_item_schema()
    {
        return Helper::config('api_schemas.board');
    }

    public function get_collection_schema()
    {
        return Helper::config('api_schemas.boards');
    }

    public function can_view_boards($request)
    {
        return true;
        // return current_user_can('administration') ?: new WP_Error(
        //     'zenboards_forbidden',
        //     __('You are not allowed to view boards.', 'zenboards'),
        //     ['status' => 403]
        // );
    }

    protected function cast_with_schema($data, $schema)
    {
        if (!isset($schema['type'])) {
            return $data;
        }

        switch ($schema['type']) {
            case 'object':
                $result = [];
                $props = $schema['properties'] ?? [];
                foreach ($props as $key => $subschema) {
                    if (isset($data[$key])) {
                        $result[$key] = $this->cast_with_schema($data[$key], $subschema);
                    }
                }
                return $result;

            case 'array':
                $items_schema = $schema['items'] ?? [];
                return array_map(fn($item) => $this->cast_with_schema($item, $items_schema), $data);

            case 'integer':
                return (int) $data;

            case 'string':
                return is_array($data) ? '' : (string) $data;

            default:
                return $data;
        }
    }
}
