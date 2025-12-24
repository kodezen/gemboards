<?php

namespace ZemBoards\Collections;

use ZemBoards\Classes\AbstractCollection;
use ZemBoards\Entities\Folder;

class FolderCollection extends AbstractCollection {

	protected string $table = 'gemboards_folders';

	protected string $object_type = 'folder';

	protected string $primary_key = 'id';

	protected string $order_by = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order       = 'ASC';
	protected string $return_type = Folder::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
