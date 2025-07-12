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
                    'labels' => 'array',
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

    public function get_all_labels()
    {
        $terms = get_terms([
            'taxonomy'   => ZENBOARDS_PLUGIN_SLUG . '_label',
            'hide_empty' => false,
        ]);

        wp_send_json_success(array_map([$this, 'normalize_term'], $terms));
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
        $task_id = intval($request['task_id']);
        $labels  = array_map('sanitize_text_field', $request['labels'] ?? []);

        wp_set_object_terms($task_id, $labels, ZENBOARDS_PLUGIN_SLUG . '_label');

        wp_send_json_success(['message' => 'Labels assigned.']);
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
