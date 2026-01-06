<?php

namespace GemBoards\Collections;

use GemBoards\Classes\AbstractCollection;
use GemBoards\Entities\NotifiedUser;

class NotifiedUserCollection extends AbstractCollection {

	protected string $table = 'gemboards_notified_users';

	protected string $object_type = 'notified_user';

	protected string $primary_key = 'id';

	protected string $order_by = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order       = 'ASC';
	protected string $return_type = NotifiedUser::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
