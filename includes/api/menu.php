<?php

namespace ZenBoards\api;

use WP_Error;
use WP_REST_Request;
use WP_REST_Server;
use ZenBoards\Utils\Helper;

class Menu {
	/**
	 * The namespace of this controller's route.
	 *
	 * @var string
	 */
	protected string $namespace;

	/**
	 * The base of this controller's route.
	 *
	 * @var string
	 */
	protected string $rest_base;

	public static function init() {
		$self            = new self();
		$self->namespace = 'zenboards/v1';
		$self->rest_base = 'workspace-menu';
		add_action( 'rest_api_init', [ $self, 'register_routes' ] );
	}

	public function register_routes() {
		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base,
			[
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => [ $this, 'get_menu' ],
				'permission_callback' => 'is_user_logged_in',
				'args'                => [],
			],
		);
		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/move-item',
			[
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => [ $this, 'move_menu_item' ],
				'permission_callback' => 'is_user_logged_in',
				'args'                => [
					'object_id'          => [
						'type'        => 'integer',
						'required'    => true,
						'description' => __( 'Object ID', 'zenboards' ),
					],
					'target_object_id'   => [
						'type'        => 'integer',
						'required'    => true,
						'description' => __( 'Target Object ID', 'zenboards' ),
					],
					'target_object_type' => [
						'type'        => 'string',
						'required'    => true,
						'enum'        => [ 'project', 'folder' ],
						'description' => __( 'Target Object Type', 'zenboards' ),
					],
				],
			],
		);
	}

	public function get_menu() {
		return rest_ensure_response( $this->get_menu_data() );
	}

	private function get_menu_data() {
		$user_id = get_current_user_id();

		$cache_key   = 'menu_for_user_' . $user_id;
		$cache_group = 'zenboards_workspace_user_menu';
		$has_cache   = wp_cache_get( $cache_key, $cache_group );
		if ( $has_cache ) {
			return $has_cache;
		}

		global $wpdb;
		// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery
		if ( current_user_can( 'manage_zenboards' ) ) {
			$folders = $wpdb->get_results( "
				SELECT
					'folder' AS type,
					folder.id AS item_id,
					folder.project_id,
					project.title AS project_name,
					project.slug AS project_slug,
					project.icon AS project_icon,
					project.color AS project_color,
					folder.id AS folder_id,
					NULL AS board_type,
					folder.title AS item_title,
					NULL AS color,
					folder.created_at AS created_at
				FROM
					{$wpdb->prefix}zenboards_folders folder
					LEFT JOIN {$wpdb->prefix}zenboards_projects project ON project.id = folder.project_id
			" );
			$boards  = $wpdb->get_results(
				"SELECT
					'board' AS type,
					b.id AS item_id,
					b.project_id,
					p.title AS project_name,
					p.slug AS project_slug,
					p.icon AS project_icon,
					p.color AS project_color,
					b.folder_id,
					b.board_type AS board_type,
					b.title AS item_title,
					b.icon_color AS color,
					b.created_at
				FROM
					{$wpdb->prefix}zenboards_boards b
					LEFT JOIN {$wpdb->prefix}zenboards_projects p ON p.id = b.project_id"
			);
		} else {
			$folders = $wpdb->get_results(
				$wpdb->prepare( "SELECT
					'folder' AS type,
					folder.id AS item_id,
					folder.project_id,
					project.title AS project_name,
					project.slug AS project_slug,
					project.icon AS project_icon,
					project.color AS project_color,
					folder.id AS folder_id,
					NULL AS board_type,
					folder.title AS item_title,
					NULL AS color,
					folder.created_at AS created_at
				FROM
					{$wpdb->prefix}zenboards_folders folder
					LEFT JOIN {$wpdb->prefix}zenboards_projects project ON project.id = folder.project_id
					INNER JOIN {$wpdb->prefix}zenboards_roles role ON role.object_type = 'project'
					AND role.object_id = project.id
					AND role.user_id = %d", $user_id )
			);
			$boards  = $wpdb->get_results(
				$wpdb->prepare( "SELECT
					'board' AS type,
					b.id AS item_id,
					b.project_id,
					p.title AS project_name,
					p.slug AS project_slug,
					p.icon AS project_icon,
					p.color AS project_color,
					b.folder_id,
					b.board_type AS board_type,
					b.title AS item_title,
					b.icon_color AS color,
					b.created_at
				FROM
					{$wpdb->prefix}zenboards_boards b
					LEFT JOIN {$wpdb->prefix}zenboards_projects p ON p.id = b.project_id
					INNER JOIN {$wpdb->prefix}zenboards_roles r ON r.object_type = 'project'
					AND r.object_id = p.id
					AND r.user_id = %d", $user_id )
			);
		}
		// phpcs:enable

		$results = array_merge( $folders, $boards );
		usort( $results, fn( $a, $b ) => strcmp( $a->created_at, $b->created_at ) );

		$data = [];
		foreach ( $results as $result ) {
			$data[ absint( $result->project_id ) ] = [
				'id'    => absint( $result->project_id ),
				'name'  => $result->project_name,
				'slug'  => $result->project_slug,
				'icon'  => $result->project_icon,
				'color' => $result->project_color,
			];
		}

		foreach ( $results as $item ) {
			if ( 'folder' === $item->type ) {
				$dt                                               = [
					'type'   => $item->type,
					'id'     => absint( $item->item_id ),
					'name'   => $item->item_title,
					'boards' => array_values(
						array_map(
							function ( $board_res ) {
								return [
									'id'    => absint( $board_res->item_id ),
									'name'  => $board_res->item_title,
									'type'  => $board_res->board_type,
									'color' => $board_res->color,
								];
							},
							array_filter( $results, fn( $res_item ) => 'board' === $res_item->type && $res_item->folder_id === $item->item_id )
						)
					),
				];
				$data[ absint( $item->project_id ) ]['folders'][] = $dt;
				continue;
			}

			if ( 'board' === $item->type && 0 === absint( $item->folder_id ) ) {
				$dt                                              = [
					'id'    => absint( $item->item_id ),
					'name'  => $item->item_title,
					'type'  => $item->board_type,
					'color' => $item->color,
				];
				$data[ absint( $item->project_id ) ]['boards'][] = $dt;
			}
		}
		$data = array_values( $data );
		wp_cache_set( $cache_key, $data, $cache_group );

		return $data;
	}

	public function move_menu_item( WP_REST_Request $request ) {
		$object_id = $request->get_param( 'object_id' );
		$board     = Helper::get_board( $object_id );
		if ( ! $board ) {
			return new WP_Error( 'rest_invalid_param', __( 'Invalid object id.', 'zenboards' ), [
				'status' => 400,
				'params' => [ 'object_id' ]
			] );
		}

		$target_object_id   = $request->get_param( 'target_object_id' );
		$target_object_type = $request->get_param( 'target_object_type' );
		if ( 'folder' === $target_object_type ) {
			$folder = Helper::get_folder( $target_object_id );
			if ( ! $folder ) {
				return new WP_Error( 'rest_invalid_param', __( 'Invalid target object id.', 'zenboards' ), [
					'status' => 400,
					'params' => [ 'target_object_id' ]
				] );
			}
			$board->set_folder_id( $folder->get_id() );
		} else {
			$project = Helper::get_project( $target_object_id );
			if ( ! $project ) {
				return new WP_Error( 'rest_invalid_param', __( 'Invalid target object id.', 'zenboards' ), [
					'status' => 400,
					'params' => [ 'target_object_id' ]
				] );
			}
			$board->set_project_id( $project->get_id() );
		}

		$board->save();

		return rest_ensure_response( [
			'success' => true,
			'menu'    => $this->get_menu_data()
		] );
	}
}
