<?php

namespace ZemBoards\Collections;

use ZemBoards\Classes\AbstractCollection;
use ZemBoards\Entities\Project;

class ProjectCollection extends AbstractCollection {

	protected string $table = 'gemboards_projects';

	protected string $object_type = 'project';

	protected string $primary_key = 'id';

	protected string $order_by = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order       = 'ASC';
	protected string $return_type = Project::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
