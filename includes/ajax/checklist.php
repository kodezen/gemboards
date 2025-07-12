<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\Utils\Helper;
use ZenBoards\WpOrm\DB;

class Checklist extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'add_checklist_item' => [
                'callback' => [$this, 'add_checklist_item'],
                'capability' => 'manage_options',
                'fields' => [
                    'task_id' => 'integer',
                    'label'   => 'string',
                ],
            ],
            'toggle_checklist_item' => [
                'callback' => [$this, 'toggle_checklist_item'],
                'capability' => 'manage_options',
                'fields' => [
                    'id' => 'integer',
                    'is_checked' => 'integer',
                ],
            ],
            'get_checklist' => [
                'callback' => [$this, 'get_checklist'],
                'capability' => 'manage_options',
                'fields' => [
                    'task_id' => 'integer',
                ],
            ],
            'delete_checklist_item' => [
                'callback' => [$this, 'delete_checklist_item'],
                'capability' => 'manage_options',
                'fields' => [
                    'id' => 'integer',
                ],
            ],
            'update_checklist_sort' => [
                'callback' => [$this, 'update_checklist_sort'],
                'capability' => 'manage_options',
                'fields' => [
                    'items' => 'array',
                ],
            ],
        ];
    }

    public function add_checklist_item($request)
    {
        $task_id = intval($request['task_id']);
        $label   = sanitize_text_field($request['label']);

        $id = (new DB(Helper::BOARD_CHECKLISTS_TABLE_NAME))->insert([
            'task_id' => $task_id,
            'label' => $label,
            'is_checked' => 0,
        ]);

        wp_send_json_success(['id' => $id, 'label' => $label, 'is_checked' => 0]);
    }

    public function toggle_checklist_item($request)
    {
        $id = intval($request['id']);
        $is_checked = intval($request['is_checked']);

        (new DB(Helper::BOARD_CHECKLISTS_TABLE_NAME))->where('id', $id)->update(['is_checked' => $is_checked]);

        wp_send_json_success(['id' => $id, 'is_checked' => $is_checked]);
    }

    public function get_checklist($request)
    {
        $task_id = intval($request['task_id']);

        $items = (new DB(Helper::BOARD_CHECKLISTS_TABLE_NAME))
            ->where('task_id', $task_id)
            ->orderBy('sort_order', 'ASC')
            ->get()
            ->map(function ($item) {
                return [
                    'id'         => $item->id,
                    'label'      => $item->label,
                    'is_checked' => (bool) $item->is_checked,
                    'sort_order' => (int) $item->sort_order,
                ];
            });

        wp_send_json_success($items);
    }

    public function delete_checklist_item($request)
    {
        $id = intval($request['id']);
        (new DB(Helper::BOARD_CHECKLISTS_TABLE_NAME))->where('id', $id)->delete();
        wp_send_json_success(['message' => 'Deleted']);
    }

    public function update_checklist_sort($request)
    {
        $items = $request['items'];

        foreach ($items as $item) {
            (new DB('zenboard_task_checklists'))
                ->where('id', intval($item['id']))
                ->update(['sort_order' => intval($item['sort_order'])]);
        }

        wp_send_json_success(['message' => 'Reordered']);
    }
}
