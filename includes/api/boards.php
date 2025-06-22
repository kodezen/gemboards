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
            '/' . $this->rest_base . '/(?P<id>\d+)',
            [
                [
                    'methods'             => WP_REST_Server::READABLE,
                    'callback'            => [$this, 'get_item'],
                    'permission_callback' => '__return_true',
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
                $task_id = $card->task_id;

                $task_title = get_the_title($task_id);
                $start_date = get_post_meta($task_id, 'start_date', true);
                $end_date   = get_post_meta($task_id, 'end_date', true);
                $time       = get_post_meta($task_id, 'time', true);

                $assignee_id = $wpdb->get_var(
                    $wpdb->prepare("SELECT user_id FROM $assignees_table WHERE card_id = %d LIMIT 1", $card->id)
                );

                $assignees = $wpdb->get_results(
                    $wpdb->prepare("SELECT user_id FROM $assignees_table WHERE card_id = %d", $card->id)
                );

                $assignee_list = [];

                foreach ($assignees as $assignee) {
                    $user_id = (int) $assignee->user_id;
                    $display_name = get_the_author_meta('display_name', $user_id);

                    if ($display_name) {
                        $assignee_list[] = [
                            'id'   => $user_id,
                            'name' => $display_name,
                        ];
                    }
                }
               
                $card_data[] = [
                    'id'         => (int) $card->id,
                    'title'      => __($task_title, 'zenboards'),
                    'sort_order' => (int) $card->sort_order,
                    'date_time'  => [
                        'startDate' => $start_date,
                        'endDate'   => $end_date,
                        'time'      => $time,
                    ],
                    'assignee'   => $assignee_list,
                ];
            }

            $response['columns'][] = [
                'id'    => (int) $column->id,
                'title' => __($column->title, 'zenboards'),
                'cards' => $card_data,
            ];
        }

        return rest_ensure_response($response);
    }

    public function get_item_schema()
    {
        return Helper::config('api_schemas.board');
    }
}
