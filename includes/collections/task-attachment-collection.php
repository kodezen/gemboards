<?php

namespace GemBoards\Collections;

use GemBoards\Classes\AbstractCollection;
use GemBoards\Entities\TaskAttachment;

class TaskAttachmentCollection extends AbstractCollection {

	protected string $table = 'gemboards_task_attachments';

	protected string $object_type = 'task_attachment';

	protected string $primary_key = 'id';

	protected string $order_by = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order       = 'ASC';
	protected string $return_type = TaskAttachment::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase
}
