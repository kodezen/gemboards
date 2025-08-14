<?php
namespace ZenBoards\Classes\Mention;
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

class Task extends  Base\Mention {
	protected string $type = 'task';

	protected function get_mentioned( array $usernames ) : ?array {
		return empty( $mentioned = get_post_meta( $this->id, $this->key, true) ) ? [] : $mentioned;
	}

	protected function update_mentioned( array $usernames ) : void {
		update_post_meta( $this->id, $this->key, $usernames );
	}
}
