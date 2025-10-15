<?php

namespace ZenBoards\API;

use WP_REST_Response;
use WP_User_Query;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use WP_REST_Controller;
use WP_REST_Server;
use WP_REST_Request;
use WP_Error;
use ZenBoards\Utils\Helper;

class Users extends WP_REST_Controller {

	public static function init() {
		$self            = new self();
		$self->namespace = 'zenboards/v1';
		$self->rest_base = 'users';
		add_action( 'rest_api_init', [ $self, 'register_routes' ] );
	}

	public function register_routes() {
		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base,
			[
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'get_items' ],
					'permission_callback' => [ $this, 'can_access_users' ],
					'args'                => [
						'paged'    => [
							'type'    => 'integer',
							'default' => 1,
						],
						'per_page' => [
							'type'    => 'integer',
							'default' => 10,
						],
						'search'   => [
							'type'     => 'string',
							'required' => false,
						],
					],
					'schema'              => [ $this, 'get_collection_schema' ],
				],
			]
		);

		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/(?P<id>\d+)',
			[
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'get_item' ],
					'permission_callback' => [ $this, 'can_access_users' ],
					'args'                => [
						'id' => [
							'type'        => 'integer',
							'required'    => true,
							'description' => __( 'User ID', 'zenboards' ),
						],
					],
					'schema'              => [ $this, 'get_item_schema' ],
				],
			]
		);

		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/me',
			[
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'get_current_user' ],
					'permission_callback' => [ $this, 'can_access_users' ],
					'args'                => [],
					'schema'              => [ $this, 'get_item_schema' ],
				],
			]
		);


		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/(?P<id>\d+)/update-role',
			[
				[
					'methods'             => WP_REST_Server::EDITABLE,
					'callback'            => [ $this, 'update_role' ],
					'permission_callback' => [ $this, 'can_access_users' ],
					'args'                => [
						'id' => [
							'type'        => 'integer',
							'required'    => true,
							'description' => __( 'User ID', 'zenboards' ),
						],
					],
					'schema'              => [ $this, 'get_item_schema' ],
				],
			]
		);
	}

	public function can_access_users( WP_REST_Request $request ): bool {
		return is_user_logged_in();
	}

	public function get_collection_schema() {
		return Helper::config( 'api_schemas.users' );
	}

	/**
	 * @param WP_REST_Request $request Full details about the request.
	 *
	 * @return WP_REST_Response|WP_Error Response object on success, or WP_Error object on failure.
	 */
	public function get_items( $request ) {
		$paged    = max( 1, intval( $request->get_param( 'paged' ) ) );
		$per_page = intval( $request->get_param( 'per_page' ) );
		$search   = sanitize_text_field( $request->get_param( 'search' ) );

		$args       = [
			'number'         => $per_page,
			'offset'         => ( $paged - 1 ) * $per_page,
			'search'         => '*' . esc_attr( $search ) . '*',
			'search_columns' => [ 'user_login', 'user_nicename', 'user_email', 'display_name' ],
			'orderby'        => 'registered',
			'order'          => 'DESC',
			'fields'         => [ 'ID', 'user_login', 'display_name', 'user_email', 'user_registered', 'user_url' ],
		];
		$user_query = new WP_User_Query( $args );

		$users = [];
		foreach ( $user_query->get_results() as $user ) {
			$users[ $user->ID ] = [
				'id'          => $user->ID,
				'username'    => $user->user_login,
				'first_name'  => get_user_meta( $user->ID, 'first_name', true ),
				'last_name'   => get_user_meta( $user->ID, 'last_name', true ),
				'name'        => $user->display_name,
				'email'       => $user->user_email,
				'url'         => $user->user_url,
				'description' => get_user_meta( $user->ID, 'description', true ),
				'avatar_url'  => get_avatar_url( $user->ID ),
				'registered'  => $user->user_registered,
				'projects'    => []
			];
		}

		$total_users = $user_query->get_total();
		$total_pages = ceil( $total_users / $per_page );

		$user_ids           = array_map( fn( $user ) => $user['id'], $users );
		$user_ids_formatter = implode( ',', array_fill( 0, count( $user_ids ), '%d' ) );

		global $wpdb;
		$projects = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT
						p.id AS permission_id,
						pr.id AS project_id,
						p.user_id AS user_id,
						p.`role`,
						p.object_type AS type,
						pr.owner_id,
						pr.title,
						pr.slug,
						pr.project_status,
						pr.description,
						pr.icon,
						pr.color,
						pr.created_at,
						pr.updated_at
					FROM
						{$wpdb->prefix}zenboards_permissions p
						INNER JOIN {$wpdb->prefix}zenboards_projects pr ON p.object_id = pr.id
					WHERE
						p.object_type = 'project' AND p.user_id IN ($user_ids_formatter)", ...$user_ids
			)
		);

		foreach ( (array) $projects as $project ) {
			$users[ $project->user_id ]['projects'][] = $project;
		}

		return rest_ensure_response( [
			'users'      => array_values( $users ),
			'pagination' => [
				'total'        => $total_users,
				'total_pages'  => $total_pages,
				'current_page' => $paged,
				'per_page'     => $per_page,
			],
		] );
	}

	public function get_item_schema(): array {
		$users = Helper::config( 'api_schemas.users' );

		return [
			'type'       => 'object',
			'properties' => $users['items']['properties'],
		];
	}

	/**
	 * @param WP_REST_Request $request Full details about the request.
	 *
	 * @return WP_REST_Response|WP_Error Response object on success, or WP_Error object on failure.
	 */
	public function get_item( $request ) {
		$user_id = $request->get_param( 'id' );

		return $this->get_user( $user_id );
	}

	public function get_current_user() {
		return $this->get_user( get_current_user_id() );
	}

	/**
	 * @param WP_REST_Request $request Full details about the request.
	 *
	 * @return WP_REST_Response|WP_Error Response object on success, or WP_Error object on failure.
	 */
	public function update_role( $request ) {
		$user_id     = $request->get_param( 'id' );
		$permissions = $request->get_param( 'permissions' );

		if ( empty( $permissions ) || ! is_array( $permissions ) ) {
			return new WP_Error( 'permissions_required', __( 'Permissions required.', 'zenboards' ) );
		}

		foreach ( $permissions as $permission ) {
			if ( ! isset( $permission['role'], $permission['permission_id'] ) ) {
				return new WP_Error( 'invalid_permission', __( 'Invalid permissions data provided.', 'zenboards' ) );
			}

			if ( ! in_array( $permission['role'], [ 'admin', 'member', 'manager', 'guest' ], true ) ) {
				return new WP_Error( 'invalid-role', __( 'Invalid role provided.', 'zenboards' ) );
			}
		}

		$user = get_user( $user_id );
		if ( ! $user ) {
			return new WP_Error( 'invalid-user', __( 'Invalid user.', 'zenboards' ) );
		}

		$case_sql = "";
		$ids      = [];
		foreach ( $permissions as $permission ) {
			$id    = (int) $permission['permission_id'];
			$ids[] = $id;
			$role  = esc_sql( $permission['role'] );

			$case_sql .= "
        WHEN {$id} THEN '{$role}'
    ";
		}
		$ids_formatter = implode( ',', array_fill( 0, count( $ids ), '%d' ) );

		global $wpdb;
		$sql = "UPDATE {$wpdb->prefix}zenboards_permissions
			    SET role = CASE id
			        {$case_sql}
			    END
			    WHERE id IN ($ids_formatter)";
		$wpdb->query( $wpdb->prepare( $sql, ...$ids ) );

		return rest_ensure_response( [
			'success' => true,
		] );
	}

	private function get_user( int $user_id ) {
		$user = get_user( $user_id );
		if ( ! $user ) {
			return new WP_Error( 'invalid-user', __( 'Invalid user.', 'zenboards' ) );
		}

		$user_data = [
			'id'          => $user->ID,
			'first_name'  => $user->first_name,
			'last_name'   => $user->last_name,
			'name'        => $user->display_name,
			'email'       => $user->user_email,
			'url'         => $user->user_url,
			'description' => $user->description,
			'avatar_url'  => get_avatar_url( $user->ID ),
			'registered'  => $user->user_registered,
			'projects'    => []
		];

		global $wpdb;
		$projects = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT
						p.id AS permission_id,
						pr.id AS project_id,
						p.user_id AS user_id,
						p.`role`,
						p.object_type AS type,
						pr.owner_id,
						pr.title,
						pr.slug,
						pr.project_status,
						pr.description,
						pr.icon,
						pr.color,
						pr.created_at,
						pr.updated_at
					FROM
						{$wpdb->prefix}zenboards_permissions p
						INNER JOIN {$wpdb->prefix}zenboards_projects pr ON p.object_id = pr.id
					WHERE
						p.object_type = 'project' AND p.user_id = %d", $user->ID
			)
		);

		if ( is_array( $projects ) ) {
			$user_data['projects'] = $projects;
		}

		return rest_ensure_response( $user_data );
	}
}
