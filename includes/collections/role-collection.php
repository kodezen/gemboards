<?php

namespace ZemBoards\Collections;

use ZemBoards\Classes\AbstractCollection;
use ZemBoards\Entities\Role;

class RoleCollection extends AbstractCollection {

	protected string $table = 'gemboards_roles';

	protected string $object_type = 'role';

	protected string $primary_key = 'id';

	protected string $order_by = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order       = 'ASC';
	protected string $return_type = Role::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
