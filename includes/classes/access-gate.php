<?php

namespace ZenBoards\Classes;

use ZenBoards\WpOrm\DB;
use ZenBoards\Settings\Base;
use ZenBoards\Utils\Helper;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class AccessGate {

	public static function can( $user_id, $permission_key, $project_id = null ) {
		$user = get_userdata( $user_id );
		if ( user_can( $user_id, 'manage_options' ) || in_array( 'zenboards_admin', (array) $user->roles, true ) ) {
			return true;
		}

		if ( empty( $project_id ) ) {
			return false;
		}

		$role = self::get_role_for_user_in_project( $user_id, $project_id );
		if ( ! $role ) {
			return false;
		}

		$settings = Base::get_settings_saved_data();
		if ( empty( $settings['permissions'][ $permission_key ] ) ) {
			return false;
		}

		$role_permissions = $settings['permissions'][ $permission_key ];

		$hierarchy = self::get_role_hierarchy();
		$roles_to_check = array( $role );
		if ( isset( $hierarchy[ $role ] ) ) {
			$roles_to_check = array_merge( $roles_to_check, $hierarchy[ $role ] );
		}

		foreach ( $roles_to_check as $r ) {
			if ( isset( $role_permissions[ $r ] ) && $role_permissions[ $r ] ) {
				return true;
			}
		}

		return false;
	}


	public static function get_role_for_user_in_project( $user_id, $project_id ) {
		$db = new DB( Helper::PERMISSIONS_TABLE_NAME );

		$row = $db
			->select( array( 'role' ) )
			->where( 'user_id', '=', $user_id )
			->where( 'object_type', '=', 'project' )
			->where( 'object_id', '=', $project_id )
			->first();

		return $row ? $row->role : null;
	}

	protected static function get_role_hierarchy() {
		return array(
			'guest'   => array(),
			'member'  => array( 'guest' ),
			'manager' => array( 'member', 'guest' ),
			'admin'   => array( 'manager', 'member', 'guest' ),
		);
	}
}
