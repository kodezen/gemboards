<?php

namespace ZenBoards\Collections;

use ZenBoards\Classes\AbstractCollection;
use ZenBoards\Entities\Project;

class ProjectCollection extends AbstractCollection {

	protected string $table = 'zenboards_projects';

	protected string $object_type = 'project';

	protected string $primary_key = 'id';

	protected string $orderBy = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order = 'ASC';
	protected string $returnType = Project::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
