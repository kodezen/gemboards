<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\WpOrm\DB;
use ZenBoards\Utils\Helper;

if (! defined("ABSPATH")) exit;

class Tasks extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'get_dashboard_tasks' => [
                'callback' => [$this, 'get_dashboard_tasks'],
                'capability' => 'manage_options',
                'fields' => [
                    'user_id' => 'integer',
                ]
            ],
            'add_task_comment' => [
                'callback'    => [$this, 'add_task_comment'],
                'capability'  => 'manage_options',
                'fields'      => [
                    'task_id' => 'integer',
                    'comment' => 'string',
                ],
            ],
            'edit_task_comment' => [
                'callback'   => [$this, 'edit_task_comment'],
                'capability' => 'manage_options',
                'fields'     => [
                    'comment_id' => 'integer',
                    'comment'    => 'string',
                ],
            ],
            'delete_task_comment' => [
                'callback'   => [$this, 'delete_task_comment'],
                'capability' => 'manage_options',
                'fields'     => [
                    'comment_id' => 'integer',
                ],
            ],
            'upload_task_attachment' => [
                'callback'   => [$this, 'upload_task_attachment'],
                'capability' => 'manage_options',
                'fields'     => [
                    'task_id' => 'integer',
                ],
            ],
            'update_task_title' => [
                'callback'   => [$this, 'update_task_title'],
                'capability' => 'manage_options',
                'fields'     => [
                    'task_id' => 'integer',
                    'title'   => 'string',
                ],
            ]
        ];
    }

    public function get_dashboard_tasks($request)
    {
        $user_id = (int) $request['user_id'];
        $now = current_time('Y-m-d');

        $cards_table      = Helper::BOARD_CARD_TABLE_NAME;
        $assignees_table  = Helper::BOARD_CARD_ASSIGNEES_TABLE_NAME;
        $boards_table     = Helper::BOARDS_TABLE_NAME;
        $columns_table    = Helper::BOARD_COLUMN_TABLE_NAME;

        $cards = (new DB($cards_table, 'c'))
            ->select([
                // Card fields
                'c.id',
                'c.task_id',
                'c.board_id',
                'c.column_id',
                'c.sprint_id',
                'c.sort_order',
                'c.archived',
                'c.due_date',
                'c.is_completed',

                // Assignee
                'a.user_id' => 'ass_user_id',

                // Board
                'b.id' => 'board_id',
                'b.title' => 'board_title',

                // Column
                'col.id' => 'column_id',
                'col.title' => 'column_title',
            ])
            ->leftJoin($assignees_table, 'a', 'a.card_id = c.id')
            ->leftJoin($boards_table, 'b', 'b.id = c.board_id')
            ->leftJoin($columns_table, 'col', 'col.id = c.column_id')
            ->where('a.user_id', '=', $user_id)
            ->get()
            ->withSchemaMap([
                'c'   => \ZenBoards\Schemas\CardSchema::class,
                'a'   => \ZenBoards\Schemas\CardAssigneeSchema::class,
                'b'   => \ZenBoards\Schemas\BoardSchema::class,
                'col' => \ZenBoards\Schemas\ColumnSchema::class,
            ]);

        $upcoming = [];
        $overdue = [];
        $no_due_date = [];
        $completed = [];

        foreach ($cards as $card) {
            if ($card->is_completed) {
                $completed[] = $card->toArray();
            } else {
                $due = $card->due_date;
                if ($due) {
                    if ($due < $now) {
                        $overdue[] = $card->toArray();
                    } else {
                        $upcoming[] = $card->toArray();
                    }
                } else {
                    $no_due_date[] = $card->toArray();
                }
            }
        }

        wp_send_json_success([
            'upcoming'      => $upcoming,
            'overdue'       => $overdue,
            'no_due_date'   => $no_due_date,
            'completed'     => $completed,
        ]);
    }

public function add_task_comment( $request ) {
    // Vars named to match the "task_comment" context
    $task_comment_user_id  = get_current_user_id();
    if ( ! $task_comment_user_id ) wp_send_json_error(['message'=>'Login required'], 401);

    $task_comment_post_id  = (int) ( $request['task_id'] ?? 0 );
    $task_comment_content  = wp_kses_post( (string) ( $request['comment'] ?? '' ) );
    $task_comment_type     = 'task_comment';

    if ( ! $task_comment_post_id || $task_comment_content === '' )
        wp_send_json_error(['message'=>'task_id & comment required'], 400);

    if ( ! get_post( $task_comment_post_id ) )
        wp_send_json_error(['message'=>'Invalid task_id'], 404);

    if ( ! comments_open( $task_comment_post_id ) )
        wp_send_json_error(['message'=>'Comments closed'], 403);

    $task_comment_user = get_userdata( $task_comment_user_id );

    $task_comment_data = [
        'comment_post_ID'      => $task_comment_post_id,
        'comment_content'      => $task_comment_content,
        'user_id'              => $task_comment_user_id,
        'comment_author'       => $task_comment_user->display_name ?? 'User',
        'comment_author_email' => $task_comment_user->user_email   ?? '',
        'comment_author_url'   => $task_comment_user->user_url     ?? '',
        'comment_type'         => $task_comment_type,
        'comment_approved'     => 1,
        'comment_date'         => current_time('mysql'),
        'comment_date_gmt'     => current_time('mysql', true),
        'comment_agent'        => $_SERVER['HTTP_USER_AGENT'] ?? '',
        'comment_author_IP'    => $_SERVER['REMOTE_ADDR']    ?? '',
    ];

    $task_comment_id = wp_insert_comment( wp_slash( $task_comment_data ) );
    if ( ! $task_comment_id ) wp_send_json_error(['message'=>'Failed to save'], 500);

    $obj = get_comment( $task_comment_id );

    wp_send_json_success([
        'id'        => (int) $task_comment_id,
        'task_id'   => $task_comment_post_id,
        'user_id'   => $task_comment_user_id,
        'name'      => get_comment_author( $task_comment_id ),
        'avatar'    => get_avatar_url( $task_comment_user_id ),
        'content'   => $obj->comment_content,
        'date'      => $obj->comment_date,
        'type'      => $obj->comment_type,
        'permalink' => get_comment_link( $task_comment_id ),
    ]);
}


    public function edit_task_comment($request)
    {
        $user_id    = get_current_user_id();
        $comment_id = intval($request['comment_id']);
        $comment    = sanitize_text_field($request['comment']);

        if (!$comment_id || empty($comment)) {
            wp_send_json_error(['message' => 'Comment ID and content are required.'], 400);
        }

        $db = new DB(Helper::BOARD_COMMENTS_TABLE_NAME);
        $existing = $db->where('id', '=', $comment_id)->first();

        if (! $existing || $existing->user_id != $user_id) {
            wp_send_json_error(['message' => 'Unauthorized to edit this comment.'], 403);
        }

        $updated = (new DB(Helper::BOARD_COMMENTS_TABLE_NAME))
            ->where('id', '=', $comment_id)
            ->update(['comment' => $comment]);

        if ($updated) {
            wp_send_json_success([
                'id'      => $comment_id,
                'comment' => $comment,
                'date'    => current_time('mysql'),
            ]);
        } else {
            wp_send_json_error(['message' => 'Failed to update comment.'], 500);
        }
    }

    public function upload_task_attachment($request)
    {
        $user_id = get_current_user_id();
        $task_id = intval($request['task_id']);

        if (!$task_id || empty($_FILES['file'])) {
            wp_send_json_error(['message' => 'Missing task ID or file.'], 400);
        }

        require_once ABSPATH . 'wp-admin/includes/file.php';

        $uploaded = wp_handle_upload($_FILES['file'], ['test_form' => false]);

        if (isset($uploaded['error'])) {
            wp_send_json_error(['message' => $uploaded['error']], 500);
        }

        $file_url  = $uploaded['url'];
        $file_path = $uploaded['file'];
        $file_name = basename($file_path);
        $file_type = wp_check_filetype($file_path);
        $file_size = filesize($file_path);

        try {
            $db = new DB(Helper::BOARD_ATTACHMENTS_TABLE_NAME);
            $id = $db->insert([
                'task_id'   => $task_id,
                'user_id'   => $user_id,
                'file_url'  => $file_url,
                'file_name' => $file_name,
                'file_type' => $file_type['type'],
                'file_size' => $file_size,
            ]);

            wp_send_json_success([
                'id'        => $id,
                'file_url'  => $file_url,
                'file_name' => $file_name,
                'file_type' => $file_type['type'],
                'file_size' => $file_size,
                'date'      => current_time('mysql'),
            ]);
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Failed to upload: ' . $e->getMessage()]);
        }
    }

    public function delete_task_comment($request)
    {
        $user_id    = get_current_user_id();
        $comment_id = intval($request['comment_id']);

        if (!$comment_id) {
            wp_send_json_error(['message' => 'Comment ID is required.'], 400);
        }

        $db = new DB(Helper::BOARD_COMMENTS_TABLE_NAME);
        $existing = $db->where('id', '=', $comment_id)->first();

        if (! $existing || $existing->user_id != $user_id) {
            wp_send_json_error(['message' => 'Unauthorized to delete this comment.'], 403);
        }

        $deleted = (new DB(Helper::BOARD_COMMENTS_TABLE_NAME))
            ->where('id', '=', $comment_id)
            ->delete();

        if ($deleted) {
            wp_send_json_success(['message' => 'Comment deleted successfully.']);
        } else {
            wp_send_json_error(['message' => 'Failed to delete comment.'], 500);
        }
    }

    public function update_task_title($request)
    {
        $task_id = intval($request['task_id']);
        $title   = sanitize_text_field($request['title']);

        if (!$task_id || empty($title)) {
            wp_send_json_error(['message' => 'Task ID and title are required.'], 400);
        }

        try {
            $updated = wp_update_post([
                'ID' => $task_id,
                'post_title' => $title
            ]);

            if ($updated) {
                wp_send_json_success(['message' => 'Task title updated successfully.']);
            } else {
                wp_send_json_error(['message' => 'Failed to update task title.'], 500);
            }
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Failed to update task title: ' . $e->getMessage()]);
        }
    }
}
