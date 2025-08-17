<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}


if ( ! function_exists( 'zenboard_task_comment_query' ) ) {
	function zenboard_task_comment_query( $args, $request ) {
		if ( empty( $request['type'] ) ) {
			return $args;
		}

		if ( empty( $request['post'] ) ) {
			return $args;  
		}

		$post_id = (int) $request['post'];
		$target_post_type = get_post_type( $post_id );
        $post_type = ZENBOARDS_PLUGIN_SLUG . '_task';

		if ( $target_post_type === $post_type ) {
			$args['type'] = sanitize_text_field( $request['type'] );
		}
		return $args;
	}
}

if ( ! function_exists( 'zenboard_task_comment_query_params' ) ) {
	function zenboard_task_comment_query_params( $params ) {
		$params['type'] = [
			'description'       => __( 'Filter comments by comment type', 'zenboard' ),
			'type'              => 'string',
			'sanitize_callback' => 'sanitize_text_field',
		];
		return $params;
	}
}
