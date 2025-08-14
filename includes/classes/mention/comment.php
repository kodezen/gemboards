<?php
namespace ZenBoards\Classes\Mention;
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

class Comment extends  Base\Mention {
	protected string $type = 'task_comment';

	protected function get_mentioned( array $usernames ) : ?array {
		return empty( $mentioned = get_comment_meta( $this->id, $this->key, true) ) ? [] : $mentioned;
	}

	protected function update_mentioned( array $usernames ) : void {
		update_comment_meta( $this->id, $this->key, $usernames );
	}
}
