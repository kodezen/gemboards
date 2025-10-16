<?php

namespace ZenBoards\Classes;

use ZenBoards\WpOrm\DB;
use ZenBoards\Settings\Base;
use ZenBoards\Utils\Helper;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class PermissionManager {

	public static function get_role( $user_id, $project_id = null ) {
		if ( empty( $project_id ) ) {
			return 'guest';
		}

		$db = new DB( Helper::PERMISSIONS_TABLE_NAME );
		$row = $db
			->select( array( 'role' ) )
			->where( 'user_id', '=', $user_id )
			->where( 'object_type', '=', 'project' )
			->where( 'object_id', '=', $project_id )
			->first();

		if ( $row && isset( $row->role ) ) {
			return $row->role;
		}

		return 'guest';
	}

	public static function can_user( $user_id, $permission, $project_id = null ) {
		if ( user_can( $user_id, 'manage_options' ) ) {
			return true;
		}

		$settings = Base::get_settings_saved_data();
		$permissions = isset( $settings['permissions'] ) ? $settings['permissions'] : array();

		if ( empty( $permissions[ $permission ] ) ) {
			return false;
		}

		$role = self::get_role( $user_id, $project_id );

		if ( isset( $permissions[ $permission ][ $role ] ) && $permissions[ $permission ][ $role ] ) {
			return true;
		}

		return false;
	}

	public static function can( $permission, $project_id = null ) {
		$user_id = get_current_user_id();
		return self::can_user( $user_id, $permission, $project_id );
	}
}
