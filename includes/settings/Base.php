<?php

namespace ZenBoards\Settings;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Base {

	public static function get_settings_saved_data() {
		$settings = get_option( ZENBOARDS_SETTINGS_NAME );
		if ( $settings ) {
			return json_decode( $settings, true );
		}

		return [];
	}

	public static function get_settings_default_data() {
		return apply_filters( 'zenboards/admin/settings_default_data', [
			'title'                 => 'ZenBoard',
			'path'                  => 'workspace',
			'logo'                  => null,
			'load_on_entire_site'   => false,
			'notification_position' => 'top-right',
			'permissions'           => [
				'invite_members'       => [
					'guest'   => false,
					'member'  => false,
					'manager' => true,
					'admin'   => true,
				],
				'manage_users'         => [
					'guest'   => false,
					'member'  => false,
					'manager' => true,
					'admin'   => true,
				],
				'manage_projects'      => [
					'guest'   => false,
					'member'  => false,
					'manager' => true,
					'admin'   => true,
				],
				'manage_boards'        => [
					'guest'   => false,
					'member'  => false,
					'manager' => true,
					'admin'   => true,
				],
				'manage_tasks'         => [
					'guest'   => false,
					'member'  => false,
					'manager' => true,
					'admin'   => true,
				],
//				'delete_tasks' => [
//					'guest'   => false,
//					'member'  => false,
//					'manager' => false,
//					'admin'   => true,
//				],
				'manage_own_tasks'     => [
					'guest'   => false,
					'member'  => true,
					'manager' => true,
					'admin'   => true,
				],
				'delete_own_tasks'     => [
					'guest'   => false,
					'member'  => true,
					'manager' => true,
					'admin'   => true,
				],
				'allow_comments'       => [
					'guest'   => false,
					'member'  => true,
					'manager' => true,
					'admin'   => true,
				],
				'manage_roles'         => [
					'guest'   => false,
					'member'  => false,
					'manager' => false,
					'admin'   => true,
				],
				'manage_permissions'   => [
					'guest'   => false,
					'member'  => false,
					'manager' => false,
					'admin'   => true,
				],
				'manage_notifications' => [
					'guest'   => false,
					'member'  => false,
					'manager' => false,
					'admin'   => true,
				],
			],
			'notifications'         => [
				'assign_tasks'   => [
					'zenboards' => true,
					'email'     => true,
				],
				'unassign_tasks' => [
					'zenboards' => true,
					'email'     => true,
				],
				'status_changes' => [
					'zenboards' => true,
					'email'     => true,
				],
				'new_comment'    => [
					'zenboards' => true,
					'email'     => true,
				],
			],
		] );
	}

	public static function save_settings( array $form_data = [] ): bool {
		$default_data  = self::get_settings_default_data();
		$saved_data    = self::get_settings_saved_data();
		$settings_data = wp_parse_args( $saved_data, $default_data );
		if ( $form_data ) {
			$settings_data = wp_parse_args( $form_data, $settings_data );
		}

		return update_option( ZENBOARDS_SETTINGS_NAME, wp_json_encode( $settings_data ) );
	}
}
