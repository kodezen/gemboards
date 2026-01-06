<?php

namespace GemBoards\Frontend;

use GemBoards\Classes\Exception\GemboardsException;
use GemBoards\Entities\Role;
use GemBoards\Utils\Helper;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Invitation {

	public static function init() {
		$self = new self();
		add_filter( 'init', [ $self, 'render_invitation_form' ] );
		add_action( 'admin_post_gemboards_invite_registration', [ $self, 'new_user_registration' ] );
		add_action( 'admin_post_nopriv_gemboards_invite_registration', [ $self, 'new_user_registration' ] );
	}

	public function render_invitation_form() {
		$is_invitation = isset( $_GET['gemboards_invitation'] ) && Helper::string_to_bool( sanitize_text_field( $_GET['gemboards_invitation'] ) );
		if ( ! $is_invitation ) {
			return;
		}

		$hash = isset( $_GET['hash'] ) ? sanitize_text_field( $_GET['hash'] ) : '';
		if ( empty( $hash ) ) {
			return;
		}

		$invitation_id = Helper::get_invitation_id_from_hash( $hash );
		if ( ! $invitation_id ) {
			wp_die( esc_html__( 'Invalid invitation link.', 'gemboards' ) );
		}

		$invitation = Helper::get_user_invitation( $invitation_id );

		Helper::get_template( 'new-user-registration.php', [
			'invitation' => $invitation
		] );
		exit;
	}

	public function new_user_registration() {
		$hash             = sanitize_text_field( $_POST['hash'] );
		$firstname        = sanitize_text_field( $_POST['firstname'] );
		$lastname         = sanitize_text_field( $_POST['lastname'] );
		$password         = sanitize_text_field( $_POST['password'] );
		$confirm_password = sanitize_text_field( $_POST['confirm_password'] );

		if ( empty( $hash ) ) {
			wp_die( esc_html__( 'Invalid invitation link.', 'gemboards' ), esc_html__( 'Field error', 'gemboards' ), [
				'back_link' => true
			] );
		}
		if ( empty( $firstname ) ) {
			wp_die( esc_html__( 'First name is required.', 'gemboards' ), esc_html__( 'Field error', 'gemboards' ), [
				'back_link' => true
			] );
		}
		if ( empty( $lastname ) ) {
			wp_die( esc_html__( 'Last name is required.', 'gemboards' ), esc_html__( 'Field error', 'gemboards' ), [
				'back_link' => true
			] );
		}
		if ( empty( $password ) ) {
			wp_die( esc_html__( 'Password is required.', 'gemboards' ), esc_html__( 'Field error', 'gemboards' ), [
				'back_link' => true
			] );
		}
		if ( empty( $confirm_password ) ) {
			wp_die( esc_html__( 'Confirm password is required.', 'gemboards' ), esc_html__( 'Field error', 'gemboards' ), [
				'back_link' => true
			] );
		}
		if ( $password !== $confirm_password ) {
			wp_die( esc_html__( 'Password & Confirmation password did not match.', 'gemboards' ), esc_html__( 'Field error', 'gemboards' ), [
				'back_link' => true
			] );
		}

		$invitation_id = Helper::get_invitation_id_from_hash( $hash );
		if ( ! $invitation_id ) {
			wp_die( esc_html__( 'Invalid invitation link.', 'gemboards' ), esc_html__( 'Session error', 'gemboards' ), [
				'back_link' => true
			] );
		}

		$invitation = Helper::get_user_invitation( $invitation_id );
		if ( ! $invitation ) {
			wp_die( esc_html__( 'Invalid invitation link.', 'gemboards' ), esc_html__( 'Session error', 'gemboards' ), [
				'back_link' => true
			] );
		}

		$email         = $invitation->get_email();
		$base_username = strstr( $email, '@', true );
		$username      = $base_username;
		$counter       = 1;
		while ( username_exists( $username ) ) {
			$username = $base_username . $counter;
			$counter ++;
		}

		$user_id = wp_insert_user( [
			'user_login'   => $username,
			'user_email'   => $email,
			'user_pass'    => $password,
			'role'         => 'subscriber',
			'display_name' => $firstname . ' ' . $lastname,
			'first_name'   => $firstname,
			'last_name'    => $lastname,
		] );
		if ( is_wp_error( $user_id ) ) {
			wp_die( esc_html( sprintf(
			// translators: %s: error message
				__( 'Registration failed: %s', 'gemboards' ), $user_id->get_error_message() ) ), esc_html__( 'Registration error', 'gemboards' ), [
				'back_link' => true
			] );
		}

		$role = new Role();
		$role->set_user_id( $user_id );
		$role->set_object_id( $invitation->get_object_id() );
		$role->set_role( 'member' );
		$role->save();

		try {
			$invitation->delete();
		} catch ( GemboardsException $e ) {
			Helper::error_log( $e->getMessage() );
		}

		wp_set_current_user( $user_id );
		wp_set_auth_cookie( $user_id, true );
		wp_safe_redirect( home_url( Helper::get_settings( 'path', '' ) ) );
	}

}
