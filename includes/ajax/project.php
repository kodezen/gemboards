<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\WpOrm\DB;
use ZenBoards\Schemas\ProjectSchema;
use ZenBoards\Utils\Helper;

if ( ! defined( "ABSPATH" ) ) {
	exit;
}

class Project extends AbstractAjaxHandler {
	public function __construct() {
		$this->actions = [
			'create_project' => [
				'callback'   => [ $this, 'create_project' ],
				'permission' => 'manage_projects',
				'fields'     => [
					'id'          => 'integer',
					'title'       => 'string',
					'slug'        => 'string',
					'description' => 'string',
					'icon'        => 'string',
					'color'       => 'string',
					'owner_id'    => 'integer',
				]
			],
			'get_project'    => [
				'callback'   => [ $this, 'get_project' ],
				'permission' => 'manage_projects',
				'fields'     => [ 'id' => 'integer' ]
			],
			'get_projects'   => [
				'callback'   => [ $this, 'get_projects' ],
			],
			'add_project_member'     => [
				'callback'   => [ $this, 'add_member' ],
				'capability' => 'manage_options',
				'fields'     => [
					'id'      => 'integer',
					'user_id' => 'integer',
					'role'    => 'string',
				]
			],
			'delete_project' => [
				'callback'   => [ $this, 'delete_project' ],
				'permission' => 'manage_projects',
				'fields'     => [ 'id' => 'integer' ]
			],
		];
	}

	public function create_project( $request ) {
		$id    = $request['id'] ?? 0;
		$title = $request['title'] ?? '';
		$slug  = $request['slug'] ?? sanitize_title( $title );
		$desc  = $request['description'] ?? '';
		$icon  = $request['icon'] ?? null;
		$color = $request['color'] ?? null;
		$owner = $request['owner_id'] ?? get_current_user_id();

		if ( empty( $title ) ) {
			wp_send_json_error( [ 'message' => 'Project title is required.' ] );
		}

		$project = new DB( Helper::PROJECTS_TABLE_NAME );

		try {
			$data = $project->updateOrCreate(
				[ 'id' => $id ],
				[
					'title'       => $title,
					'slug'        => $slug,
					'description' => $desc,
					'icon'        => $icon,
					'color'       => $color,
					'owner_id'    => $owner,
				]
			);

			if ( 0 === $id && isset( $data->id ) ) {
				global $wpdb;
				$permission_table = $wpdb->prefix . Helper::PERMISSIONS_TABLE_NAME;
				$wpdb->insert(
					$permission_table,
					[
						'user_id'     => $owner,
						'object_id'   => $data->id,
						'object_type' => 'project',
						'role'        => 'admin',
					]
				);
			}

			wp_send_json_success( $data->withSchema( ProjectSchema::class )->toArray() ?? [] );
		} catch ( \Exception $e ) {
			wp_send_json_error( [ 'message' => 'Failed: ' . $e->getMessage() ] );
		}
	}

	public function get_project( $request ) {
		$id = $request['id'] ?? 0;
		if ( empty( $id ) ) {
			wp_send_json_error( [ 'message' => 'Project ID is required.' ] );
		}

		$project = new DB( Helper::PROJECTS_TABLE_NAME );

		try {
			$data = $project->findOrFail( $id );
			wp_send_json_success( $data->withSchema( ProjectSchema::class )->toArray() ?? [] );
		} catch ( \Exception $e ) {
			wp_send_json_error( [ 'message' => 'Project not found: ' . $e->getMessage() ] );
		}
	}

	public function get_projects() {
		try {
			$user_id = get_current_user_id();

			if ( Helper::user_is_zenboards_admin( $user_id ) ) {
				$project = new DB( Helper::PROJECTS_TABLE_NAME );
				$data = $project->get()->withSchema( ProjectSchema::class )->toArray();
				wp_send_json_success( $data ?? [] );
			}

			$project_ids = Helper::get_user_project_ids( $user_id );

			if ( empty( $project_ids ) ) {
				wp_send_json_success( [] );
			}

			$project = new DB( Helper::PROJECTS_TABLE_NAME );
			$data = $project
				->whereIn( 'id', $project_ids )
				->get()
				->withSchema( ProjectSchema::class )
				->toArray();

			wp_send_json_success( $data ?? [] );

		} catch ( \Exception $e ) {
			wp_send_json_error([
				'message' => 'Error fetching projects: ' . $e->getMessage(),
				'status'  => 500
			]);
		}
	}
	
	public function add_member( array $payload ) {
		if ( ! isset( $payload['id'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Project ID is required.', 'zenboards' ) ] );
		}

		if ( ! isset( $payload['user_id'] ) ) {
			wp_send_json_error( [ 'message' => __( 'User ID is required.', 'zenboards' ) ] );
		}

		$project_id = absint( $payload['id'] );
		$user       = get_user( $payload['user_id'] );
		if ( ! $user ) {
			wp_send_json_error( [ 'message' => __( 'User not found.', 'zenboards' ) ] );
		}

		$permission = ( new DB( Helper::PERMISSIONS_TABLE_NAME ) )
			->where( 'object_id', $project_id )
			->where( 'object_type', 'project' )
			->where( 'user_id', $user->ID )
			->first();
		if ( $permission ) {
			wp_send_json_error( [ 'message' => __( 'Permission already exists.', 'zenboards' ) ] );
		}

		$role = $payload['role'] ?? 'member';

		global $wpdb;
		$table = $wpdb->prefix . Helper::PERMISSIONS_TABLE_NAME;
		$wpdb->insert(
			$table,
			[
				'user_id'     => $user->ID,
				'object_id'   => $project_id,
				'object_type' => 'project',
				'role'        => $role,
			],
			[
				'%d',
				'%d',
				'%s',
				'%s',
			]
		);

		wp_send_json_success();
	}

	public function delete_project( $request ) {
		$id = $request['id'] ?? 0;
		if ( empty( $id ) ) {
			wp_send_json_error( [ 'message' => 'Project ID is required.' ] );
		}

		$project = new DB( Helper::PROJECTS_TABLE_NAME );

		try {
			$deleted = $project->where( 'id', '=', $id )->delete();
			if ( $deleted ) {
				global $wpdb;
				$permission_table = $wpdb->prefix . Helper::PERMISSIONS_TABLE_NAME;
				$wpdb->query(
					$wpdb->prepare(
						"DELETE FROM $permission_table WHERE object_id = %d AND object_type = 'project'", $id
					)
				);

				wp_send_json_success( [ 'message' => 'Project deleted successfully.' ] );
			} else {
				wp_send_json_error( [ 'message' => 'Failed to delete project.' ] );
			}
		} catch ( \Exception $e ) {
			wp_send_json_error( [ 'message' => 'Error deleting project: ' . $e->getMessage() ] );
		}
	}
}
