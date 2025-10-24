<?php

namespace ZenBoards\Collections;

use ZenBoards\Classes\AbstractCollection;
use ZenBoards\Entities\Board;

class BoardCollection extends AbstractCollection {

	protected string $table = 'zenboards_boards';

	protected string $object_type = 'price';

	protected string $primary_key = 'id';

	protected string $orderBy = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order = 'ASC';
	protected string $returnType = Board::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
