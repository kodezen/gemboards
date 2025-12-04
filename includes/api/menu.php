<?php

namespace ZenBoards\api;

use WP_REST_Server;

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
	}

	public function get_menu() {
		$user_id = get_current_user_id();

		$cache_key   = 'menu_for_user_' . $user_id;
		$cache_group = 'zenboards_workspace_user_menu';
		$has_cache   = wp_cache_get( $cache_key, $cache_group );
		if ( $has_cache ) {
			return rest_ensure_response($has_cache);
		}

		global $wpdb;
		// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery
		$results = $wpdb->get_results(
			$wpdb->prepare("
			(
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
						{$wpdb->prefix}zenboards_folders AS folder
						LEFT JOIN {$wpdb->prefix}zenboards_projects AS project ON project.id = folder.project_id
						INNER JOIN {$wpdb->prefix}zenboards_roles AS role ON role.object_type = 'project'
						AND role.object_id = project.id AND role.user_id = %d
				)
				UNION
				(
					SELECT
						'board' AS type,
						board.id AS item_id,
						board.project_id,
						project.title AS project_name,
						project.slug AS project_slug,
						project.icon AS project_icon,
						project.color AS project_color,
						board.folder_id AS folder_id,
						board.board_type AS board_type,
						board.title AS item_title,
						board.icon_color AS color,
						board.created_at AS created_at
					FROM
						{$wpdb->prefix}zenboards_boards AS board
						LEFT JOIN {$wpdb->prefix}zenboards_projects AS project ON project.id = board.project_id
						INNER JOIN {$wpdb->prefix}zenboards_roles AS role ON role.object_type = 'project'
						AND role.object_id = project.id AND role.user_id = %d
				)
				ORDER BY
					created_at ASC", $user_id, $user_id)
		);
		// phpcs:enable

		$data = [];
		foreach ( $results as $item ) {
			$dt = [
				'type'    => $item->type,
				'project' => [
					'id'    => absint($item->project_id),
					'name'  => $item->project_name,
					'slug'  => $item->project_slug,
					'icon'  => $item->project_icon,
					'color' => $item->project_color,
				],
			];

			if ( 'folder' === $item->type ) {
				$dt['folder'] = [
					'id'     => absint($item->item_id),
					'name'   => $item->item_title,
					'boards' => array_map(
						function ( $board_res ) {
							return [
								'id'    => absint($board_res->item_id),
								'name'  => $board_res->item_title,
								'type'  => $board_res->board_type,
								'color' => $board_res->color,
							];
						},
						array_filter($results, fn( $res_item) => 'board' === $res_item->type && $res_item->folder_id === $item->item_id )
					),
				];
				$data[]       = $dt;
				continue;
			}

			if ( 'board' === $item->type && 0 === absint($item->folder_id) ) {
				$dt['board'] = [
					'id'    => absint($item->item_id),
					'name'  => $item->item_title,
					'type'  => $item->board_type,
					'color' => $item->color,
				];
				$data[]      = $dt;
			}
		}
		wp_cache_set( $cache_key, $data, $cache_group );

		return rest_ensure_response($data);
	}
}
