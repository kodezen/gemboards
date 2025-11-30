<?php

namespace ZenBoards\Collections;

use ZenBoards\Classes\AbstractCollection;
use ZenBoards\Entities\Board;
use ZenBoards\entities\CardAssignee;

class CardAssigneeCollection extends AbstractCollection {

	protected string $table = 'zenboards_card_assignees';

	protected string $object_type = 'card_assignees';

	protected string $primary_key = 'id';

	protected string $order_by = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order       = 'ASC';
	protected string $return_type = CardAssignee::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
