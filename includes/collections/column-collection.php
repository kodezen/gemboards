<?php

namespace ZenBoards\Collections;

use ZenBoards\Classes\AbstractCollection;
use ZenBoards\Entities\Column;

class ColumnCollection extends AbstractCollection {

	protected string $table = 'zenboards_columns';

	protected string $object_type = 'column';

	protected string $primary_key = 'id';

	protected string $order_by = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order       = 'ASC';
	protected string $return_type = Column::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
