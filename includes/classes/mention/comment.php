<?php
namespace ZenBoards\Classes\Mention;
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

class Comment extends  Base\Mention {
	protected string $type = 'task_comment';

	public static function init() : void {
		add_filter( "rest_prepare_comment", function( $response, $comment, $request ) {
			$post_id = $comment->comment_post_ID;
			$target_post_type = get_post_type($post_id);
		
			$post_type = ZENBOARDS_PLUGIN_SLUG . '_task';
			if ( $post_type === $target_post_type ) { 
				$content = $response->data['content']['rendered'] ?? '';
				$ins = new static( $content, $comment->comment_ID );
		
				$response->data['content']['rendered'] =  $ins->get_rendered_content();
			}
			return $response;
		}, 10, 3);
	}

	protected function get_mentioned() : ?array {
		return empty( $mentioned = get_comment_meta( $this->id, $this->key, true) ) ? [] : $mentioned;
	}

	protected function update_mentioned( array $usernames ) : void {
		update_comment_meta( $this->id, $this->key, $usernames );
	}
}
