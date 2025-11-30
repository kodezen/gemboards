<?php

namespace ZenBoards\Collections;

use ZenBoards\Classes\AbstractCollection;
use ZenBoards\Entities\TaskChecklistGroup;

class TaskChecklistGroupCollection extends AbstractCollection {

	protected string $table = 'zenboards_task_checklist_groups';

	protected string $object_type = 'task_checklist_group';

	protected string $primary_key = 'id';

	protected string $order_by = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order       = 'ASC';
	protected string $return_type = TaskChecklistGroup::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
