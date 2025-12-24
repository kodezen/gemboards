<?php

namespace ZemBoards\Collections;

use ZemBoards\Classes\AbstractCollection;
use ZemBoards\Entities\Notification;

class NotificationCollection extends AbstractCollection {

	protected string $table = 'gemboards_notifications';

	protected string $object_type = 'notification';

	protected string $primary_key = 'id';

	protected string $order_by = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order       = 'ASC';
	protected string $return_type = Notification::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
