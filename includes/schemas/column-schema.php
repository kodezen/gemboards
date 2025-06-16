<?php

namespace ZenBoards\Schemas;

class ColumnSchema {
	public static array $casts = [
		'id'          => 'int',
		'board_id'    => 'int',
		'title'       => 'string',
		'slug'        => 'slug',
		'sort_order'  => 'int',
		'status_slug' => 'slug',
	];
}
