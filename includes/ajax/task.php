<?php

namespace ZenBoards\Ajax;

use PHPUnit\TextUI\Help;
use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\WpOrm\DB;
use ZenBoards\Utils\Helper;

if (! defined('ABSPATH')) exit;

class Task extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'add_task_comment' => [
                'callback'    => [$this, 'add_task_comment'],
                'capability'  => 'manage_options',
                'fields'      => [
                    'task_id' => 'integer',
                    'comment' => 'string',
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

    public function add_task_comment($request)
    {
        $user_id = get_current_user_id();
        $task_id = intval($request['task_id']);
        $comment = sanitize_text_field($request['comment']);

        if (!$task_id || empty($comment)) {
            wp_send_json_error(['message' => 'Task ID and comment are required.'], 400);
        }

        try {
            $db = new DB(Helper::BOARD_COMMENTS_TABLE_NAME);
            $id = $db->insert([
                'task_id' => $task_id,
                'user_id' => $user_id,
                'comment' => $comment,
            ]);

            wp_send_json_success([
                'id'      => $id,
                'user_id' => $user_id,
                'name'    => get_the_author_meta('display_name', $user_id),
                'avatar'  => get_avatar_url($user_id),
                'content' => $comment,
                'date'    => current_time('mysql'),
            ]);
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Failed to add comment: ' . $e->getMessage()]);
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
            $db = new DB(Helper::BOARD_ATTACHMENTs_TABLE_NAME);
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
