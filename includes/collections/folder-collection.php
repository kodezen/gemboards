<?php

namespace ZenBoards\Collections;

use ZenBoards\Classes\AbstractCollection;
use ZenBoards\Entities\Folder;

class FolderCollection extends AbstractCollection {

	protected string $table = 'zenboards_folders';

	protected string $object_type = 'folder';

	protected string $primary_key = 'id';

	protected string $order_by = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order       = 'ASC';
	protected string $return_type = Folder::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
