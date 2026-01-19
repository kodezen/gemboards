<?php

namespace GemBoards\Collections;

use GemBoards\Classes\AbstractCollection;
use GemBoards\Entities\UserInvitation;

class UserInvitationCollection extends AbstractCollection {

	protected string $table = 'gemboards_user_invitations';

	protected string $object_type = 'user_invitation';

	protected string $primary_key = 'id';

	protected string $order_by = 'id';

	protected string $order       = 'ASC';
	protected string $return_type = UserInvitation::class;
}
