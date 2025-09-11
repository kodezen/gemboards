<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;

class Taxonomy extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'get_all_priorities' => [
                'callback'   => [$this, 'get_all_priorities'],
                'capability' => 'manage_options',
            ],
            'get_all_labels' => [
                'callback'   => [$this, 'get_all_labels'],
                'capability' => 'manage_options',
            ],
            'set_task_priority' => [
                'callback'   => [$this, 'set_task_priority'],
                'capability' => 'manage_options',
                'fields'     => [
                    'task_id' => 'integer',
                    'priority' => 'string',
                ],
            ],
            'set_task_labels' => [
                'callback'   => [$this, 'set_task_labels'],
                'capability' => 'manage_options',
                'fields'     => [
                    'task_id' => 'integer',
                    'board_id'=> 'integer',
                    'labels' => 'array|string',
                ],
            ],
        ];
    }

    public function get_all_priorities()
    {
        $terms = get_terms([
            'taxonomy'   => ZENBOARDS_PLUGIN_SLUG . '_priority',
            'hide_empty' => false,
        ]);

        wp_send_json_success(array_map([$this, 'normalize_term'], $terms));
    }

    public function get_task_labels($request)
    {
        $task_id = intval($request['task_id']);

        $terms = wp_get_object_terms($task_id, ZENBOARDS_PLUGIN_SLUG . '_label');

        if (is_wp_error($terms)) {
            wp_send_json_error(['message' => 'Failed to fetch labels.']);
        }

        $labels = array_map(function ($term) {
            return [
                'id'         => $term->term_id,
                'title'      => $term->name,
                'bg_color'   => get_term_meta($term->term_id, 'bg_color', true) ?: '#cccccc',
                'text_color' => get_term_meta($term->term_id, 'text_color', true) ?: '#000000',
                'board_id'   => (int) get_term_meta($term->term_id, 'board_id', true),
            ];
        }, $terms);

        wp_send_json_success($labels);
    }


    public function set_task_priority($request)
    {
        $task_id  = intval($request['task_id']);
        $priority = sanitize_text_field($request['priority']);

        wp_set_object_terms($task_id, [$priority], ZENBOARDS_PLUGIN_SLUG . '_priority');

        wp_send_json_success(['message' => 'Priority assigned.']);
    }

    public function set_task_labels($request)
    {
        $task_id = intval($request['task_id'] ?? $request['card_id']);
        $labels  = $request['labels'] ?? [];

        if (!$task_id || !is_array($labels)) {
            wp_send_json_error(['message' => 'Missing task_id or labels.'], 400);
        }

        $term_ids = [];

        foreach ($labels as $label) {
            $id         = intval($label['id']);
            $title      = sanitize_text_field($label['title']);
            $bg_color   = sanitize_hex_color($label['bg_color']) ?: '#cccccc';
            $text_color = sanitize_hex_color($label['text_color']) ?: '#000000';
            $board_id   = intval($request['board_id']);

            if ($id === 0) {
                $result = wp_insert_term($title, ZENBOARDS_PLUGIN_SLUG . '_label');
                if (is_wp_error($result)) {
                    continue;
                }
                $id = $result['term_id'];
            }

            update_term_meta($id, 'bg_color', $bg_color);
            update_term_meta($id, 'text_color', $text_color);
            update_term_meta($id, 'board_id', $board_id);

            $term_ids[] = $id;
        }

        wp_set_object_terms($task_id, $term_ids, ZENBOARDS_PLUGIN_SLUG . '_label');

        wp_send_json_success([
            'message'  => 'Labels assigned and updated.',
            'term_ids' => $term_ids,
        ]);
    }

    private function normalize_term($term)
    {
        return [
            'id'    => $term->term_id,
            'name'  => $term->name,
            'slug'  => $term->slug,
        ];
    }
}
