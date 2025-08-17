<?php
namespace ZenBoards\Classes\Mention;
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

class Task extends  Base\Mention {
	protected string $type = 'task';

	public static function init() : void {
        $post_type = ZENBOARDS_PLUGIN_SLUG . '_task';
		add_filter( "rest_prepare_{$post_type}", function( $response, $post, $request ) {
			$original = apply_filters( 'the_content', $post->post_content );
			$ins = new static( $original, $post->ID );
			$response->data['content']['rendered'] = $ins->get_rendered_content();
			return $response;
		}, 10, 3);
	}

	protected function get_mentioned() : ?array {
		return empty( $mentioned = get_post_meta( $this->id, $this->key, true) ) ? [] : $mentioned;
	}

	protected function update_mentioned( array $usernames ) : void {
		update_post_meta( $this->id, $this->key, $usernames );
	}
}
