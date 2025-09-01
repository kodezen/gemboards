<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
use ZenBoards\Classes\Notification;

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


if ( ! function_exists( 'zenboard_task_mention_notification' ) ) {
	function zenboard_task_mention_notification( ?int $task_id, ?array $usernames ) : void {
		$current_user = wp_get_current_user();
		if ( is_array( $usernames ) && ! empty( $current_user->user_login ) ) {
			$usernames = array_diff( $usernames, [ $current_user->user_login ] );
		}
		if ( empty( $usernames ) ) return;
		$task = get_post( $task_id );
		if( ! $task ) return;
		$ins = new Notification( 
			'mentioned_in_task_content', 
			'task', 
			sprintf( __( 'You are mentioned in \'%1$s\'', 'zenboard' ), $task->post_title )
		);
		$ins->set_ref( null, $task_id );
		$ins->from_user( get_current_user_id() );
		$ins->to_users_by_username( $usernames );
		$ins->set_payload( (array) $task );
		$ins->send();
	}
}

if ( ! function_exists( 'zenboard_task_comment_mention_notification' ) ) {
	function zenboard_task_comment_mention_notification( ?int $task_comment_id, ?array $usernames ) : void {
		$current_user = wp_get_current_user();
		if ( is_array( $usernames ) && ! empty( $current_user->user_login ) ) {
			$usernames = array_diff( $usernames, [ $current_user->user_login ] );
		}
		
		if ( empty( $usernames ) ) return;

		$task_comment = get_comment( $task_comment_id );
		if( ! $task_comment ) return;
		$ins = new Notification( 
			'mentioned_in_task_comment', 
			'task', 
			sprintf( __( 'You are mentioned in comment of \'%1$s\'', 'zenboard' ), $task_comment->comment_author  )
		);
		$ins->set_ref( null, $task_comment_id );
		$ins->from_user( get_current_user_id() );
		$ins->to_users_by_username( $usernames );
		$ins->set_payload( (array) $task_comment );
		$ins->send();
	}
}
