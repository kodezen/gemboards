<?php

namespace ZenBoards\Schemas;

class CardSchema {
	public static array $casts = [
		'id'         => 'int',
		'board_id'   => 'int',
		'task_id'    => 'int',
		'column_id'  => 'int',
		'sprint_id'  => 'int',
		'sort_order' => 'int',
        'is_completed' => 'bool',
        'archived'   => 'bool',
		// 'started_date' => 'date', // returns 'Y-m-d' string
		'due_date'   => 'date', // returns 'Y-m-d' string
	];
}
