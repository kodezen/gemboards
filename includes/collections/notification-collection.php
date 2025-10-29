<?php

namespace ZenBoards\Collections;

use ZenBoards\Classes\AbstractCollection;
use ZenBoards\Entities\Notification;

class NotificationCollection extends AbstractCollection {

	protected string $table = 'zenboards_notifications';

	protected string $object_type = 'notification';

	protected string $primary_key = 'id';

	protected string $orderBy = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order = 'ASC';
	protected string $returnType = Notification::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
