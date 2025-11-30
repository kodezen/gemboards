<?php

namespace ZenBoards\utils\traits;

use Exception;
use ZenBoards\Classes\Exception\ZenboardsException;
use ZenBoards\Entities\Folder;
use ZenBoards\Entities\Role;

trait Project {

	public static function get_project( int $id ) {
		try {
			return new \ZenBoards\Entities\Project( $id );
		} catch ( ZenBoardsException | Exception $e ) {
			return false;
		}
	}

	public static function get_folder( int $id ) {
		try {
			return new Folder( $id );
		} catch ( ZenBoardsException | Exception $e ) {
			return false;
		}
	}

	public static function get_role( int $id ) {
		try {
			return new Role( $id );
		} catch ( ZenBoardsException | Exception $e ) {
			return false;
		}
	}

	public static function get_user_project_role( int $project_id, int $user_id ) {
		if ( ! $project_id || ! $user_id ) {
			return false;
		}

		global $wpdb;

		$cache_key = "project_role:$project_id:$user_id";
		$id        = wp_cache_get( $cache_key, 'zenboards_projects' );

		if ( false !== $id ) {
			return self::get_role( $id );
		}

		// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery
		$id = (int) $wpdb->get_var( $wpdb->prepare( "SELECT object_id FROM {$wpdb->prefix}zenboards_roles WHERE object_id = %d AND object_type = 'project' AND user_id = %d LIMIT 1;", $project_id, $user_id ) );
		// phpcs:enable

		wp_cache_set( $cache_key, $id, 'zenboards_projects', DAY_IN_SECONDS );

		if ( ! $id ) {
			return false;
		}

		try {
			return new Role( $id );
		} catch ( ZenBoardsException | Exception $e ) {
			return false;
		}
	}
}
