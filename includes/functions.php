<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
use ZenBoards\Classes\Notification;
use ZenBoards\WpOrm\DB;
use ZenBoards\Schemas\CardSchema;
use ZenBoards\Utils\Helper;
use ZenBoards\Classes\Mention\Comment;
use ZenBoards\Schemas\BoardSchema;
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
			'mentioned_in_task', 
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

if ( ! function_exists( 'zenboard_add_card_users_activity' ) ) {
	function zenboard_add_card_users_activity( ?int $card_id, ?int $user_id ) : void {
		try{
			$card = ( new DB( Helper::BOARD_CARD_TABLE_NAME ) )
						->findOrFail( $card_id )
						->withSchema( CardSchema::class )
						->toArray() ?? [];

			$current_user = wp_get_current_user();
			$user = get_userdata( $user_id );
			$comment = sprintf( 
				__( '@%1$s is assigned by @%2$s', 'zenboard' ), 
				$user->user_login,
				$current_user->user_login ?? 'System'
			);

			$id  = wp_insert_comment( [
				'comment_post_ID'      => $card['task_id'], 
				'comment_author'       => $current_user->user_login ?? 'System', 
				'comment_content'      => $comment,
				'comment_type'         => 'activity', 
				'comment_approved'     => 1,
				'user_id'              => get_current_user_id(),
			] );
			if ( false === $id ){
				return;
			}
			$comment = ( new Comment( $comment, $id, false ) )->rendered( true );
			$ins = new Notification( 
				'assigned_user_to_task', 
				'task', 
				$comment
			);
			$ins->set_ref( null, absint( $card['task_id'] ) );
			$ins->from_user( get_current_user_id() );
			$ins->to_users( [ $user_id ] );
			$ins->set_payload( (array) get_post( $card['task_id'] ) );
			$ins->send();
		}
		catch ( \Throwable $e ) {
			// @TODO
		}
	}
}

if ( ! function_exists( 'zenboard_remove_card_users_activity' ) ) {
	function zenboard_remove_card_users_activity( ?int $card_id, ?int $user_id ) : void {
		try {
			$card = ( new DB( Helper::BOARD_CARD_TABLE_NAME ) )
						->findOrFail( $card_id )
						->withSchema( CardSchema::class )
						->toArray() ?? [];

			$current_user = wp_get_current_user();
			$user = get_userdata( $user_id );
			$comment = sprintf( 
				__( '@%1$s is removed by @%2$s', 'zenboard' ), 
				$user->user_login,
				$current_user->user_login ?? 'System'
			);

			$id  = wp_insert_comment( [
				'comment_post_ID'      => $card['task_id'], 
				'comment_author'       => $current_user->user_login ?? 'System', 
				'comment_content'      => $comment,
				'comment_type'         => 'activity', 
				'comment_approved'     => 1,
				'user_id'              => get_current_user_id(),
			] );
			if ( false === $id ){
				return;
			}
			$comment = ( new Comment( $comment, $id, false ) )->rendered( true );
			$ins = new Notification( 
				'removed_user_from_task', 
				'task', 
				$comment
			);
			$ins->set_ref( null, absint( $card['task_id'] ) );
			$ins->from_user( get_current_user_id() );
			$ins->to_users( [ $user_id ] );
			$ins->set_payload( (array) get_post( $card['task_id'] ) );
			$ins->send();
		
		}
		catch ( \Throwable $e ) {
			// @TODO
		}
	}
}

if ( ! function_exists( 'zenboard_board_member_assigned' ) ) {
	function zenboard_board_member_assigned( int $board_id, int $user_id ) : void {
		try {
			$current_user = wp_get_current_user();
			$user = get_userdata( $user_id );
			$comment = sprintf( 
				__( '%1$s is assigned by %2$s', 'zenboard' ), 
				$user->display_name,
				$current_user->display_name ?? 'System'
			);

			$board = ( new DB( Helper::BOARDS_TABLE_NAME ) )
				->findOrFail( $board_id )
				->withSchema( BoardSchema::class )->toArray() ?? [];

			$ins = new Notification( 
				'assigned_user_to_board', 
				'board', 
				$comment
			);
			$ins->set_ref( $board_id );
			$ins->from_user( get_current_user_id() );
			$ins->to_users( [ $user_id ] );
			$ins->set_payload( (array) $board );
			$ins->send();
		
		}
		catch ( \Throwable $e ) {
			// @TODO
		}

	}
}


if ( ! function_exists( 'zenboard_board_member_removed' ) ) {
	function zenboard_board_member_removed( int $board_id, int $user_id ) : void {
		try {
			$current_user = wp_get_current_user();
			$user = get_userdata( $user_id );
			$comment = sprintf( 
				__( '%1$s is removed by %2$s', 'zenboard' ), 
				$user->display_name,
				$current_user->display_name ?? 'System'
			);

			$board = ( new DB( Helper::BOARDS_TABLE_NAME ) )
				->findOrFail( $board_id )
				->withSchema( BoardSchema::class )->toArray() ?? [];

			$ins = new Notification( 
				'removed_user_from_board', 
				'board', 
				$comment
			);
			$ins->set_ref( $board_id );
			$ins->from_user( get_current_user_id() );
			$ins->to_users( [ $user_id ] );
			$ins->set_payload( (array) $board );
			$ins->send();
		
		}
		catch ( \Throwable $e ) {
			// @TODO
		}

	}
}



		// $current_user = wp_get_current_user();
		// $comment = sprintf( 
		// 	__( 'This task is created @%1$s.', 'zenboard' ), 
		// 	$current_user->user_login ?? 'System'
		// );

		// $id  = wp_insert_comment( [
		// 	'comment_post_ID'      => $data['task_id'], 
		// 	'comment_author'       => $current_user->user_login ?? 'System', 
		// 	'comment_content'      => $comment,
		// 	'comment_type'         => 'activity', 
		// 	'comment_approved'     => 1,
		// 	'user_id'              => get_current_user_id(),
		// ] );
		// if ( false === $id ){
		// 	return;
		// }
		// $comment = ( new Comment( $comment, $id, false ) )->rendered( true );