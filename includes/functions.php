<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ZenBoards\Entities\Notification;
use ZenBoards\Entities\NotifiedUser;
use ZenBoards\Utils\Helper;
use ZenBoards\Classes\Mention\Comment;

if ( ! function_exists( 'zenboard_task_comment_query' ) ) {
	function zenboard_task_comment_query( $args, $request ) {
		if ( empty( $request['type'] ) ) {
			return $args;
		}

		if ( empty( $request['post'] ) ) {
			return $args;
		}

		$post_id          = (int) $request['post'];
		$target_post_type = get_post_type( $post_id );
		$post_type        = ZENBOARDS_PLUGIN_SLUG . '_task';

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
	function zenboard_task_mention_notification( ?int $task_id, ?array $usernames ): void {
		$current_user = wp_get_current_user();
		if ( is_array( $usernames ) && ! empty( $current_user->user_login ) ) {
			$usernames = array_diff( $usernames, [ $current_user->user_login ] );
		}
		if ( empty( $usernames ) ) {
			return;
		}
		$task = get_post( $task_id );
		if ( ! $task ) {
			return;
		}

		$notification = new Notification();
		$notification->set_event_type( 'mentioned_in_task' );
		$notification->set_notification_object_type( 'task' );
		$notification->set_object_id( $task_id );
		$notification->set_from_user_id( get_current_user_id() );
		$notification->set_message( sprintf( __( 'You are mentioned in \'%1$s\'', 'zenboards' ), $task->post_title ) );
		$notification->set_meta( wp_json_encode( $task ) );
		$notification->save();
	}
}

if ( ! function_exists( 'zenboard_task_comment_mention_notification' ) ) {
	function zenboard_task_comment_mention_notification( ?int $task_comment_id, ?array $usernames ): void {
		$current_user = wp_get_current_user();
		if ( is_array( $usernames ) && ! empty( $current_user->user_login ) ) {
			$usernames = array_diff( $usernames, [ $current_user->user_login ] );
		}

		if ( empty( $usernames ) ) {
			return;
		}

		$task_comment = get_comment( $task_comment_id );
		if ( ! $task_comment ) {
			return;
		}
		$notification = new Notification();
		$notification->set_event_type( 'mentioned_in_task_comment' );
		$notification->set_object_id( $task_comment_id );
		$notification->set_notification_object_type( 'task' );
		$notification->set_message( sprintf( __( 'You are mentioned in comment of \'%1$s\'', 'zenboards' ), $task_comment->comment_author ) );
		$notification->set_meta( wp_json_encode( $task_comment ) );
		$notification->set_from_user_id( get_current_user_id() );
		$notification->save();

		global $wpdb;
		$usernames_formatter = implode( ',', array_fill( 0, count( $usernames ), '%s' ) );
		$results             = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT ID FROM $wpdb->users WHERE user_login IN ($usernames_formatter)", ...$usernames
			)
		);
		$user_ids            = array_map( fn( $user ) => absint( $user->ID ), $results );

		foreach ( $user_ids as $to_user ) {
			$notified_user = new NotifiedUser();
			$notified_user->set_notification_id( $notification->get_id() );
			$notified_user->set_to_user_id( $to_user );
			$notified_user->save();
		}
	}
}

if ( ! function_exists( 'zenboard_add_card_users_activity' ) ) {
	function zenboard_add_card_users_activity( ?int $card_id, ?int $user_id ): void {
		try {
			$card = Helper::get_card( $card_id ?? 0 );
			if ( ! $card ) {
				return;
			}

			$current_user = wp_get_current_user();
			$user         = get_userdata( $user_id );
			$comment      = sprintf(
				__( '@%1$s is assigned by @%2$s', 'zenboards' ),
				$user->user_login,
				$current_user->user_login ?? 'System'
			);

			$id = wp_insert_comment( [
				'comment_post_ID'  => $card->get_task_id(),
				'comment_author'   => $current_user->user_login ?? 'System',
				'comment_content'  => $comment,
				'comment_type'     => 'activity',
				'comment_approved' => 1,
				'user_id'          => get_current_user_id(),
			] );
			if ( ! $id ) {
				return;
			}
			$comment      = ( new Comment( $comment, $id, false ) )->rendered( true );
			$notification = new Notification();
			$notification->set_event_type( 'assigned_user_to_task' );
			$notification->set_notification_object_type( 'task' );
			$notification->set_object_id( $card->get_task_id() );
			$notification->set_from_user_id( get_current_user_id() );
			$notification->set_meta( wp_json_encode( $card->get_task() ) );
			$notification->set_message( $comment );
			$notification->save();

			if ( ! $user_id ) {
				$notified_user = new NotifiedUser();
				$notified_user->set_notification_id( $notification->get_id() );
				$notified_user->set_to_user_id( $user_id );
				$notified_user->save();
			}
		} catch ( \Throwable $e ) {
			// @TODO
		}
	}
}

if ( ! function_exists( 'zenboard_remove_card_users_activity' ) ) {
	function zenboard_remove_card_users_activity( ?int $card_id, ?int $user_id ): void {
		try {
			$card = Helper::get_card( $card_id ?? 0 );
			if ( ! $card ) {
				return;
			}

			$current_user = wp_get_current_user();
			$user         = get_userdata( $user_id );
			$comment      = sprintf(
				__( '@%1$s is removed by @%2$s', 'zenboards' ),
				$user->user_login,
				$current_user->user_login ?? 'System'
			);

			$id = wp_insert_comment( [
				'comment_post_ID'  => $card->get_task_id(),
				'comment_author'   => $current_user->user_login ?? 'System',
				'comment_content'  => $comment,
				'comment_type'     => 'activity',
				'comment_approved' => 1,
				'user_id'          => get_current_user_id(),
			] );
			if ( ! $id ) {
				return;
			}
			$comment = ( new Comment( $comment, $id, false ) )->rendered( true );

			$notification = new Notification();
			$notification->set_event_type( 'removed_user_from_task' );
			$notification->set_notification_object_type( 'task' );
			$notification->set_object_id( $card->get_task_id() );
			$notification->set_from_user_id( get_current_user_id() );
			$notification->set_meta( wp_json_encode( $card->get_task() ) );
			$notification->set_message( $comment );
			$notification->save();

			if ( ! $user_id ) {
				$notified_user = new NotifiedUser();
				$notified_user->set_notification_id( $notification->get_id() );
				$notified_user->set_to_user_id( $user_id );
				$notified_user->save();
			}

		} catch ( \Throwable $e ) {
			// @TODO
		}
	}
}

if ( ! function_exists( 'zenboard_board_member_assigned' ) ) {
	function zenboard_board_member_assigned( int $board_id, int $user_id ): void {
		try {
			$current_user = wp_get_current_user();
			$user         = get_userdata( $user_id );
			$comment      = sprintf(
				__( '%1$s is assigned by %2$s', 'zenboards' ),
				$user->display_name,
				$current_user->display_name ?? 'System'
			);

			$board = Helper::get_board( $board_id );
			if ( ! $board ) {
				return;
			}

			$notification = new Notification();
			$notification->set_event_type( 'assigned_user_to_board' );
			$notification->set_notification_object_type( 'board' );
			$notification->set_object_id( $board_id );
			$notification->set_from_user_id( get_current_user_id() );
			$notification->set_meta( wp_json_encode( array_merge( $board->get_data(), [
				'id'         => $board->get_id(),
				'created_at' => $board->get_date_created_at() ? $board->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
				'updated_at' => $board->get_date_updated_at() ? $board->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
			] ) ) );
			$notification->set_message( $comment );
			$notification->save();

			if ( ! $user_id ) {
				$notified_user = new NotifiedUser();
				$notified_user->set_notification_id( $notification->get_id() );
				$notified_user->set_to_user_id( $user_id );
				$notified_user->save();
			}
		} catch ( \Throwable $e ) {
			// @TODO
		}

	}
}


if ( ! function_exists( 'zenboard_board_member_removed' ) ) {
	function zenboard_board_member_removed( int $board_id, int $user_id ): void {
		try {
			$current_user = wp_get_current_user();
			$user         = get_userdata( $user_id );
			$comment      = sprintf(
				__( '%1$s is removed by %2$s', 'zenboards' ),
				$user->display_name,
				$current_user->display_name ?? 'System'
			);

			$board = Helper::get_board( $board_id );
			if ( ! $board ) {
				return;
			}

			$notification = new Notification();
			$notification->set_event_type( 'removed_user_from_board' );
			$notification->set_notification_object_type( 'board' );
			$notification->set_object_id( $board_id );
			$notification->set_from_user_id( get_current_user_id() );
			$notification->set_meta( wp_json_encode( array_merge( $board->get_data(), [
				'id'         => $board->get_id(),
				'created_at' => $board->get_date_created_at() ? $board->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
				'updated_at' => $board->get_date_updated_at() ? $board->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
			] ) ) );
			$notification->set_message( $comment );
			$notification->save();

			if ( ! $user_id ) {
				$notified_user = new NotifiedUser();
				$notified_user->set_notification_id( $notification->get_id() );
				$notified_user->set_to_user_id( $user_id );
				$notified_user->save();
			}

		} catch ( \Throwable $e ) {
			// @TODO
		}
	}
}

if ( ! function_exists( 'zenboards_top_bar_link' ) ) {
	function zenboards_top_bar_link( $wp_admin_bar ): void {
		if ( ! is_admin() && ! is_user_logged_in() ) {
			return;
		}

		$wp_admin_bar->add_node( [
			'id'     => 'visit_workspace',
			'title'  => __( 'Visit Workspace', 'zenboards' ),
			'href'   => home_url( Helper::get_settings( 'path', '' ) ),
			'meta'   => [
				'target' => '_blank',
				'title'  => 'Visit the workspace area',
			],
			'parent' => 'site-name',
		] );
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
