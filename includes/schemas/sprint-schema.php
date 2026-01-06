<?php

namespace GemBoards\Schemas;

class SprintSchema {
	public static array $casts = [
		'id'           => 'int',
		'board_id'     => 'int',
		'title'        => 'string',
		'slug'         => 'slug',
		'start_date'   => 'date',
		'end_date'     => 'date',
		'is_active'    => 'bool',
		'is_completed' => 'bool',
	];
}
