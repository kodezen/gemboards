<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;

if ( ! defined( "ABSPATH" ) ) {
	exit;
}

class Setting extends AbstractAjaxHandler {

	public function __construct() {
		$this->actions = [
			'get_profile_settings'    => [
				'callback'   => [ $this, 'get_profile_settings' ],
				'capability' => 'manage_options',
			],
			'update_profile_settings' => [
				'callback'   => [ $this, 'update_profile_settings' ],
				'capability' => 'manage_options',
				'fields'     => [
					'first_name'           => 'string',
					'last_name'            => 'string',
					'email'                => 'email',
					'avatar_attachment_id' => 'int'
				]
			],
			'get_settings'            => [
				'callback'   => [ $this, 'get_settings' ],
				'capability' => 'manage_options',
			],
		];
	}

	public function get_profile_settings() {
		$user   = wp_get_current_user();
		$avatar = get_user_meta( $user->ID, 'zenboards_avatar', true );
		if ( empty( $avatar ) ) {
			$avatar_url = get_avatar_url( $user->ID );
		} else {
			$avatar_url = wp_get_attachment_image_url( $avatar );
		}

		wp_send_json( [
			'first_name' => $user->first_name,
			'last_name'  => $user->last_name,
			'email'      => $user->user_email,
			'avatar'     => [
				'url'           => $avatar_url,
				'type'          => empty( $avatar_url ) ? 'gravatar' : 'custom',
				'attachment_id' => absint( $avatar ),
			]
		] );
	}

	public function update_profile_settings( array $payload ) {
		$user = wp_get_current_user();

		$existing_user = get_user_by( 'email', $payload['email'] );
		if ( $existing_user && $existing_user->ID !== $user->ID ) {
			wp_send_json_error( [
				'message' => __( 'This email is already registered.', 'zenboards' )
			] );
		}

		$attachment_id = absint( $payload['avatar_attachment_id'] ?? '' );
		if ( $attachment_id ) {
			$attachment_url = wp_get_attachment_url( $attachment_id );
			if ( ! $attachment_url ) {
				wp_send_json_error( [
					'message' => __( 'Invalid profile image selected!', 'zenboards' )
				] );
			}
			update_user_meta( $user->ID, 'zenboards_avatar', $attachment_id );
		} else {
			delete_user_meta( $user->ID, 'zenboards_avatar' );
		}

		$result = wp_update_user( [
			'ID'         => $user->ID,
			'first_name' => $payload['first_name'],
			'last_name'  => $payload['last_name'],
			'user_email' => $payload['email'],
		] );
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message()
			] );
		}

		$this->get_profile_settings();
	}

	public function get_settings() {

	}

}
