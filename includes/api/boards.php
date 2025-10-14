<?php

namespace ZenBoards\API;

use PHPUnit\TextUI\Help;
use ZenBoards\WpOrm\DB;
use ZenBoards\Classes\Mention\Task;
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
                        'assignee_ids' => [
                            'type'        => 'string',
                            'required'    => false,
                            'description' => __('card assignee filter', 'zenboards'),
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
                'project_id'          => $board->project_id,
                'folder_id'           => $board->folder_id,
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

        $board = (new DB(Helper::BOARDS_TABLE_NAME))
            ->where('id', $board_id)
            ->first();

        if (! $board) {
            return new \WP_Error('not_found', __('Board not found', 'zenboards'), ['status' => 404]);
        }

        $columns = (new DB(Helper::BOARD_COLUMN_TABLE_NAME))
            ->where('board_id', $board_id)
            ->orderBy('sort_order', 'ASC')
            ->get();

        $response = [
            'board_id'    => $board->id,
            'project_id'  => $board->project_id,
            'folder_id'   => $board->folder_id,
            'board_title' => $board->title,
            'board_type'  => $board->board_type ?? 'default',
            'board_slug'  => $board->slug ?? '',
            'columns'     => [],
            'labels'      => array_map(function ($term) {
                return [
                    'id'         => (int) $term->term_id,
                    'name'       => $term->name,
                    'bg_color'   => get_term_meta($term->term_id, 'bg_color', true) ?: '#cccccc',
                    'text_color' => get_term_meta($term->term_id, 'text_color', true) ?: '#000000',
                ];
            }, get_terms([
                'taxonomy'   => ZENBOARDS_PLUGIN_SLUG . '_label',
                'hide_empty' => false,
            ])),
        ];

        foreach ($columns as $column) {
            // $cards = (new DB(Helper::BOARD_CARD_TABLE_NAME))
            //     ->where('column_id', $column->id)
            //     ->orderBy('sort_order', 'ASC')
            //     ->get();
            $table = $wpdb->prefix . Helper::BOARD_CARD_TABLE_NAME;
            $assignee_table = $wpdb->prefix . Helper::BOARD_CARD_ASSIGNEES_TABLE_NAME;
            $assignee_ids    = explode( ',', (string) $request->get_param('assignee_ids') );
            $where = '';
            // var_dump($assignee_ids[0]);
            if (  ! empty( $assignee_ids[0] ) ) {
                $acs_args = array_filter( array_map( 'absint', $assignee_ids ) );
                $acs_placeholder = implode( ',', array_fill( 0, count( $acs_args ), '%d' ) );
                $where .= ' (';
                $where .= empty( $acs_args) ? '' : $wpdb->prepare( "EXISTS(
                            SELECT 1
                            FROM {$assignee_table} ac1
                            WHERE ac1.card_id = c.id AND
                            ac1.user_id IN ({$acs_placeholder})
                        )", ...$acs_args );
                if ( in_array( 'not-assigned', $assignee_ids ) ) {
                    $where .=  ( empty( $acs_args) ? '' : ' OR' ) . " NOT EXISTS(
                        SELECT 1
                        FROM {$assignee_table} ac
                        WHERE ac.card_id = c.id
                    )";
                }
                
                $where .= ') ';
            }
            $where = empty( $where ) ? '' : " AND {$where}";
            // var_dump($where);
            $cards = $wpdb->get_results(
                $wpdb->prepare(
                    "SELECT c.*,(
                        SELECT GROUP_CONCAT(ac.user_id) 
                        FROM {$assignee_table} ac
                        WHERE ac.card_id = c.id
                    ) as assignee_ids
                     FROM {$table} c 
                     WHERE c.column_id = %d {$where}
                     ORDER BY c.sort_order ASC",
                    $column->id
                )
            );
            $card_data = [];

            foreach ($cards as $card) {
                
                // $assignee_ids    = $request->get_param('assignee_ids');
                // $status_filter   = $request->get_param('status');
                // $search_filter   = $request->get_param('search');
                // $stage_filter    = $request->get_param('stage');
                $user_ids = json_decode( '[' . $card->assignee_ids . ']', true );
                $task_id = (int) $card->task_id;
                if (empty( $task = get_post($task_id))) {
                    continue;
                }

                $task_title       = $task->post_title;
                $task_description = apply_filters('the_content', $task->post_content);
                $priority = get_the_terms($task_id, ZENBOARDS_PLUGIN_SLUG . '_priority') ?: [];
                $labels   = get_the_terms($task_id, ZENBOARDS_PLUGIN_SLUG . '_label') ?: [];
                $start_date       = get_post_meta($task_id, 'start_date', true);
                $end_date         = get_post_meta($task_id, 'end_date', true);
                $time             = get_post_meta($task_id, 'time', true);

                $normalize_terms = function ($terms) {
                    return array_map(function ($term) {
                        return [
                            'id'    => (int) $term->term_id,
                            'name'  => $term->name,
                            'slug'  => $term->slug,
                        ];
                    }, $terms);
                };

                $priority_data = $normalize_terms($priority);

                $labels_data = array_map(function ($term) {
                    return [
                        'id'         => (int) $term->term_id,
                        'name'       => $term->name,
                        'bg_color'   => get_term_meta($term->term_id, 'bg_color', true) ?: '#cccccc',
                        'text_color' => get_term_meta($term->term_id, 'text_color', true) ?: '#000000',
                    ];
                }, $labels);

                $comments = (new DB(Helper::BOARD_COMMENTS_TABLE_NAME))
                    ->where('task_id', $task_id)
                    ->orderBy('created_at', 'DESC')
                    ->get()
                    ->map(function ($row) {
                        return [
                            'id'      => (int) $row->id,
                            'user_id' => (int) $row->user_id,
                            'content' => $row->comment,
                            'date'    => $row->created_at,
                            'avatar'  => get_avatar_url($row->user_id),
                            'name'    => get_the_author_meta('display_name', $row->user_id),
                        ];
                    });

                $attachments = (new DB(Helper::BOARD_ATTACHMENTS_TABLE_NAME))
                    ->where('task_id', $task_id)
                    ->orderBy('created_at', 'DESC')
                    ->get()
                    ->map(function ($file) {
                        return [
                            'id'        => (int) $file->id,
                            'file_url'  => $file->file_url,
                            'file_name' => $file->file_name,
                            'file_type' => $file->file_type,
                            'file_size' => (int) $file->file_size,
                            'date'      => $file->created_at,
                        ];
                    });

                $assignee_list = array_map(function ($user_id) {
                    return [
                        'id'     => (int) $user_id,
                        'name'   => get_the_author_meta('display_name', $user_id),
                        'avatar' => get_avatar_url($user_id, ['size' => 96]),
                    ];
                }, $user_ids);

                $checklist = (new DB(Helper::BOARD_CHECKLISTS_TABLE_NAME))
                    ->where('task_id', $task_id)
                    ->orderBy('sort_order', 'ASC')
                    ->get()
                    ->map(function ($item) {
                        return [
                            'id' => $item->id,
                            'label' => $item->label,
                            'is_checked' => (bool) $item->is_checked,
                            'sort_order' => (int) $item->sort_order,
                        ];
                    });

                // $comments = get_comments(['post_id' => $task_id, 'status' => 'approve']);
                // $comment_data = array_map(function ($comment) {
                //     return [
                //         'id'        => (int) $comment->comment_ID,
                //         'content'   => $comment->comment_content,
                //         'date_time' => get_comment_date('Y-m-d H:i', $comment),
                //         'author'    => $comment->comment_author,
                //         'avatar'    => get_avatar_url($comment->user_id, ['size' => 96]),
                //     ];
                // }, $comments);

                $activity_data = [];

                $card_data[] = [
                    'id'          => (int) $card->id,
                    'column_id'   => (int) $column->id,
                    'board_id'    => (int) $board_id,
                    'task_id'     => $task_id,
                    'title'       => __($task_title, 'zenboards'),
                    'description_rendered' => get_post_meta( $task_id, 'task_rendered', true ),
                    'description' => $task_description,
                    'sort_order'  => (int) $card->sort_order,
                    'date_time'   => [
                        'startDate' => $start_date,
                        'endDate'   => $end_date,
                        'time'      => $time,
                    ],
                    'assignee'    => $assignee_list,
                    // 'comment_data'    => $comment_data,
                    'comments'    => $comments,
                    'activity'    => $activity_data,
                    'priority'    => $priority_data,
                    'labels'      => $labels_data,
                    'attachments' => $attachments,
                    'checklist'   => $checklist,
                ];
            }

            $response['columns'][] = [
                'id'         => (int) $column->id,
                'sort_order' => (int) $column->sort_order,
                'board_id'   => (int) $board_id,
                'title'      => __($column->title, 'zenboards'),
                'cards'      => $card_data,
            ];
        }

        $schema   = $this->get_item_schema();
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

        // Convert Collection to array before processing
        if ($data instanceof \ZenBoards\WpOrm\Collection) {
            $data = $data->toArray();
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
