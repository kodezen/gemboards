<?php

namespace ZemBoards\utils\traits;

use Exception;
use ZemBoards\Classes\Exception\ZenboardsException;
use ZemBoards\Entities\Folder;
use ZemBoards\Entities\Role;

trait Project {

	public static function get_project( int $id ) {
		try {
			return new \ZemBoards\Entities\Project( $id );
		} catch ( ZemBoardsException | Exception $e ) {
			return false;
		}
	}

	public static function get_folder( int $id ) {
		try {
			return new Folder( $id );
		} catch ( ZemBoardsException | Exception $e ) {
			return false;
		}
	}

	public static function get_role( int $id ) {
		try {
			return new Role( $id );
		} catch ( ZemBoardsException | Exception $e ) {
			return false;
		}
	}

	public static function get_user_project_role( int $project_id, int $user_id ) {
		if ( ! $project_id || ! $user_id ) {
			return false;
		}

		global $wpdb;

		$cache_key = "project_role:$project_id:$user_id";
		$id        = wp_cache_get( $cache_key, 'gemboards_projects' );

		if ( false !== $id ) {
			return self::get_role( $id );
		}

		// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery
		$id = (int) $wpdb->get_var( $wpdb->prepare( "SELECT object_id FROM {$wpdb->prefix}gemboards_roles WHERE object_id = %d AND object_type = 'project' AND user_id = %d LIMIT 1;", $project_id, $user_id ) );
		// phpcs:enable

		wp_cache_set( $cache_key, $id, 'gemboards_projects', DAY_IN_SECONDS );

		if ( ! $id ) {
			return false;
		}

		try {
			return new Role( $id );
		} catch ( ZemBoardsException | Exception $e ) {
			return false;
		}
	}
}
