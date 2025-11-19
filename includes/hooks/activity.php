<?php

namespace ZenBoards\hooks;

use ZenBoards\Classes\Mention\Comment;
use ZenBoards\Entities\Notification;
use ZenBoards\Entities\NotifiedUser;
use ZenBoards\Utils\Helper;

class Activity {

	public static function init() {
		$self = new self();

		// Card activity
		add_action( 'zenboards/card/user_assigned', [ $self, 'add_card_users_activity' ], 10, 2 );
		add_action( 'zenboards/card/user_removed', [ $self, 'remove_card_users_activity' ], 10, 2 );
	}

	public function add_card_users_activity( int $card_id, int $user_id ) {
		try {
			$card = Helper::get_card( $card_id );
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
		}
	}

	public function remove_card_users_activity( int $card_id, int $user_id ) {
		try {
			$card = Helper::get_card( $card_id );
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
		}
	}

}
