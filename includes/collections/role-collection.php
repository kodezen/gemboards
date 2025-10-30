<?php

namespace ZenBoards\Collections;

use ZenBoards\Classes\AbstractCollection;
use ZenBoards\Entities\Role;

class RoleCollection extends AbstractCollection {

	protected string $table = 'zenboards_roles';

	protected string $object_type = 'role';

	protected string $primary_key = 'id';

	protected string $orderBy = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order = 'ASC';
	protected string $returnType = Role::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
