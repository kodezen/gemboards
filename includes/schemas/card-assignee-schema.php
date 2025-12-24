<?php

namespace ZemBoards\Schemas;

class CardAssigneeSchema {
	public static array $casts = [
		'id'      => 'int',
		'card_id' => 'int',
		'user_id' => 'int',
	];
}
