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
    }}
