<?php
namespace ZenBoards\Classes\Mention;
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}
use WP_Post;
use WP_REST_Request;
class Task extends  Base\Mention {
	protected string $type = 'task';

	public static function init() : void {
        $post_type = ZENBOARDS_PLUGIN_SLUG . '_task';
		add_filter( "rest_prepare_{$post_type}", function( $response, $post, $request ) {
			$ins = new static( "", $post->ID );
			$response->data['content']['rendered'] = get_post_meta( $ins->id, $ins->type . '_rendered', true );
			
			if ( ! empty( $post->post_content ) && empty( $response->data['content']['rendered'] ) ) {
				$original = apply_filters( 'the_content', $post->post_content );
				$ins = new static( $original, $post->ID );
				$response->data['content']['rendered'] = $ins->get_rendered_content();
				update_post_meta( 
					$ins->id, 
					$ins->type . '_rendered', 
					$response->data['content']['rendered'] 
				);
			}
			return $response;
		}, 10, 3);

		add_filter( "rest_after_insert_{$post_type}", function( WP_Post $post, WP_REST_Request $request, bool $creating ) {
			$original = apply_filters( 'the_content', $post->post_content );
			$ins = new static( $original, $post->ID );
			update_post_meta( $ins->id, $ins->type . '_rendered', $ins->get_rendered_content() );
		}, 10, 3);
	}

	protected function get_mentioned() : ?array {
		return empty( $mentioned = get_post_meta( $this->id, $this->key, true) ) ? [] : $mentioned;
	}

	protected function update_mentioned( array $usernames ) : void {
		update_post_meta( $this->id, $this->key, $usernames );
	}
}
