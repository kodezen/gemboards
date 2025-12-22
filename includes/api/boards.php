<?php

namespace ZenBoards\API;

use WP_REST_Request;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Classes\PermissionResolver;
use ZenBoards\Collections\BoardCollection;
use ZenBoards\Collections\RoleCollection;
use ZenBoards\Entities\Board;
use ZenBoards\Entities\Column;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use WP_REST_Controller;
use WP_REST_Server;
use WP_Error;
use ZenBoards\Utils\Helper;
use ZenBoardsPro\Collections\SprintCollection;

class Boards extends WP_REST_Controller {

	public static function init() {
		$self            = new self();
		$self->namespace = 'zenboards/v1';
		$self->rest_base = 'boards';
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
					'permission_callback' => 'is_user_logged_in',
					'args'                => [],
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
					'permission_callback' => [ $this, 'check_board_permissions' ],
					'args'                => [
						'id'           => [
							'type'        => 'integer',
							'required'    => true,
							'description' => __( 'Board ID', 'zenboards' ),
						],
						'search'       => [
							'type'        => 'string',
							'required'    => false,
							'default'     => '',
							'description' => __( 'Search query.', 'zenboards' ),
						],
						'assignee_ids' => [
							'type'        => 'string',
							'required'    => false,
							'description' => __( 'card assignee filter', 'zenboards' ),
						],
						'page'         => [
							'type'        => 'integer',
							'required'    => false,
							'description' => __( 'Current page', 'zenboards' ),
						],
					],
				],
			]
		);
	}

	// phpcs:disable Generic.CodeAnalysis.UnusedFunctionParameter.FoundInExtendedClass
	public function get_items( $request ) {
		$boards = BoardCollection::get_boards_for_user();

		$items = [];
		foreach ( $boards as $board ) {
			$items[] = $this->get_board_array( $board );
		}

		return rest_ensure_response( $items );
	} //phpcs:enable

	public function check_board_permissions( WP_REST_Request $request ): bool {
		return is_user_logged_in() && PermissionResolver::can( 'view_projects', [
				'board_id' => $request->get_param( 'id' ),
			] );
	}

	public function get_item( $request ) {
		$board_id = (int) $request->get_param( 'id' );
		$board    = Helper::get_board( $board_id );
		if ( ! $board ) {
			return new WP_Error( 'not_found', __( 'Board not found', 'zenboards' ), [ 'status' => 404 ] );
		}

		if ( ! current_user_can( 'manage_zenboards' ) ) {
			try {
				$roles = new RoleCollection( [
					'object_type' => 'project',
					'object_id'   => $board->get_project_id(),
					'user_id'     => get_current_user_id(),
					'fields'      => 'ids'
				] );
				$roles = $roles->get_results();
			} catch ( ZenboardsInvalidArgumentException $e ) {
				$roles = [];
			}
			$role = reset( $roles );
			if ( ! $role ) {
				return new WP_Error(
					'forbidden_action',
					__( 'You do not have permission to perform this action.', 'zenboards' ),
					[
						'status' => 403,
						'title'  => __( 'Access denied', 'zenboards' ),
					]
				);
			}
		}

		$user_id = get_current_user_id();
		if ( $user_id ) {
			$recently_open = get_user_meta( $user_id, 'zenboards_recently_open', true );
			$recently_open = is_array( $recently_open ) ? $recently_open : [];

			if ( ! empty( $recently_open ) ) {
				$has_item = in_array( $board_id, array_column( $recently_open, 'board_id' ), true );
				if ( false !== $has_item ) {
					$recently_open = Helper::move_array_item_by_key( $recently_open, 'board_id', $board_id, 0 );
				} else {
					if ( 5 <= count( $recently_open ) ) {
						$recently_open = array_slice( $recently_open, 0, 4 );
					}
					$new_recently_open = [
						[
							'board_id'   => $board_id,
							'board_type' => $board->get_board_type(),
						],
					];
					$recently_open     = array_merge( $new_recently_open, $recently_open );
				}
			} else {
				$recently_open[] = [
					'board_id'   => $board_id,
					'board_type' => $board->get_board_type(),
				];
			}

			update_user_meta( $user_id, 'zenboards_recently_open', $recently_open );
		}

		$current_page = $request->get_param( 'page' ) ?? 1;
		$cache_key    = md5( wp_json_encode( [
			'board_id'     => $board_id,
			'search'       => $request->get_param( 'search' ),
			'assignee_ids' => $request->get_param( 'assignee_ids' ),
			'page'         => $current_page,
		] ) );
		$cache_group  = "zenboards_single_board_api";

		/** @var Column[] $columns */
		$columns = $board->get_columns();

		$response = $this->get_board_array( $board );
		$labels   = [];
		foreach (
			get_terms( [
				'taxonomy'   => ZENBOARDS_PLUGIN_SLUG . '_label',
				'hide_empty' => false,
			] ) as $term
		) {
			$labels[ $term->term_id ] = [
				'id'         => $term->term_id,
				'name'       => $term->name,
				'slug'       => $term->slug,
				'bg_color'   => get_term_meta( $term->term_id, 'bg_color', true ) ?: '#cccccc',
				'text_color' => get_term_meta( $term->term_id, 'text_color', true ) ?: '#000000',
			];
		}
		$response['labels'] = array_values( $labels );

		$priorities = [];
		foreach (
			get_terms( [
				'taxonomy'   => ZENBOARDS_PLUGIN_SLUG . '_priority',
				'hide_empty' => false,
			] ) as $term
		) {
			$priorities[ $term->term_id ] = [
				'id'   => $term->term_id,
				'name' => $term->name,
				'slug' => $term->slug,
			];
		}

		$response['columns'] = [];
		foreach ( $columns as $column ) {
			$response['columns'][ $column->get_id() ] = [
				'id'                => $column->get_id(),
				'sort_order'        => $column->get_sort_order(),
				'board_id'          => $board_id,
				'title'             => $column->get_title(),
				'color'             => $column->get_color(),
				'total_cards_count' => 0,
				'cards'             => [],
			];
		}

		$pagination_cache_key = "pagination_$cache_key";
		$pagination           = wp_cache_get( $pagination_cache_key, $cache_group );
		if ( false !== $pagination ) {
			$response['pagination'] = $pagination;
		}

		$cards_cache_key = "card_objects_$cache_key";
		$card_objects    = wp_cache_get( $cards_cache_key, $cache_group );

		$columns_cards_count_cache_key = "columns_cards_count_$cache_key";
		$columns_cards_count_list      = wp_cache_get( $columns_cards_count_cache_key, $cache_group );

		global $wpdb;
		if ( ! is_array( $card_objects ) || ! isset( $response['pagination'] ) || false === $columns_cards_count_list ) {
			$card_query = $wpdb->prepare( "
			SELECT card.*, post.post_title, post.post_content 
				FROM {$wpdb->prefix}zenboards_cards card
				    INNER JOIN $wpdb->posts post ON card.task_id = post.ID
				WHERE archived = 0 AND board_id = %d", $board_id );

			$search = $request->get_param( 'search' );
			if ( ! empty( $search ) ) {
				$card_query .= $wpdb->prepare( " AND (post.post_title LIKE '%s' AND post.post_content LIKE '%s')", "%$search%", "%$search%" );
			}

			$assignee_ids     = [];
			$has_not_assigned = false;
			if ( ! empty( $request->get_param( 'assignee_ids' ) ) ) {
				$assignee_ids     = explode( ',', $request->get_param( 'assignee_ids' ) );
				$has_not_assigned = in_array( 'not-assigned', $assignee_ids, true );
				$assignee_ids     = array_map( 'absint', $assignee_ids );
				$assignee_ids     = array_filter( $assignee_ids );
			}
			if ( ! empty( $assignee_ids ) ) {
				$assignee_ids_formatter = implode( ',', array_fill( 0, count( $assignee_ids ), '%d' ) );
				if ( $has_not_assigned ) {
					$card_query .= $wpdb->prepare( " AND (
					EXISTS (
						SELECT
							1
						FROM
							{$wpdb->prefix}zenboards_card_assignees AS ca
						WHERE
							ca.card_id = card.id
							AND ca.user_id IN ($assignee_ids_formatter)
						LIMIT 1
					)
					OR NOT EXISTS (
						SELECT
							1
						FROM
							{$wpdb->prefix}zenboards_card_assignees AS ca2
						WHERE
							ca2.card_id = card.id
						LIMIT 1
					)
				)", ...$assignee_ids );
				} else {
					$card_query .= $wpdb->prepare( " AND (
					EXISTS (
						SELECT
							1
						FROM
							{$wpdb->prefix}zenboards_card_assignees AS ca
						WHERE
							ca.card_id = card.id
							AND ca.user_id IN ($assignee_ids_formatter)
						LIMIT 1
					)
				)", ...$assignee_ids );
				}
			}

			$per_page    = 15 * count( $columns );
			$offset      = $per_page * ( $current_page - 1 );
			$total_cards = $wpdb->get_var( str_replace( "card.*, post.post_title, post.post_content", "COUNT(card.id)", $card_query ) );
			$total_cards = absint( $total_cards );
			$total_pages = ceil( $total_cards / $per_page );
			$pagination  = [
				'per_page'     => $per_page,
				'total'        => $total_cards,
				'current_page' => $current_page,
				'total_pages'  => $total_pages
			];
			wp_cache_set( $pagination_cache_key, $pagination, $cache_group );
			$response['pagination'] = $pagination;

			$columns_cards_count_list = $wpdb->get_results( str_replace( "card.*, post.post_title, post.post_content", "column_id, COUNT(*) AS cards", $card_query . ' GROUP BY column_id' ) );
			wp_cache_set( $columns_cards_count_cache_key, $columns_cards_count_list, $cache_group );

			$card_query   .= $wpdb->prepare( " ORDER BY sort_order LIMIT %d, %d", $offset, $per_page );
			$card_objects = $wpdb->get_results( $card_query );
			wp_cache_set( $cards_cache_key, $card_objects, $cache_group );
		}

		foreach ( ( $columns_cards_count_list ?? [] ) as $columns_cards_count_item ) {
			$column_id = absint( $columns_cards_count_item->column_id );
			if ( 0 === $column_id) {
				$response['backlog_cards_count'] = (int) $columns_cards_count_item->cards;
				continue;
			}
			$response['columns'][ (int) $columns_cards_count_item->column_id ]['total_cards_count'] = (int) $columns_cards_count_item->cards;
		}

		$all_card_data = [];
		$all_card_ids  = [];
		$all_task_ids  = [];
		$task_card_map = [];
		foreach ( $card_objects as $card_object ) {
			$card_id                   = absint( $card_object->id );
			$task_id                   = absint( $card_object->task_id );
			$all_card_ids[]            = $card_id;
			$all_task_ids[]            = $task_id;
			$task_card_map[ $task_id ] = $card_id;
			$all_card_data[ $card_id ] = [
				'id'          => $card_id,
				'column_id'   => absint( $card_object->column_id ),
				'board_id'    => absint( $card_object->board_id ),
				'task_id'     => $task_id,
				'sprint_id'   => absint( $card_object->sprint_id ),
				'title'       => $card_object->post_title,
				'sort_order'  => absint( $card_object->sort_order ),
				'due_date'    => ! empty( $card_object->due_date ) ? get_date_from_gmt( $card_object->due_date, 'Y-m-d' ) : null,
				'assignees'   => [],
				'priority'    => null,
			];
		}

		if ( ! empty( $all_task_ids ) ) {
			$card_ids_cache_key = md5( wp_json_encode( $all_card_ids ) );
			$terms              = wp_get_object_terms(
				$all_task_ids,
				'zenboards_priority',
				[
					'fields' => 'all_with_object_id',
				]
			);
			foreach ( $terms as $term ) {
				$all_card_data[ $task_card_map[ absint( $term->object_id ) ] ]['priority'] = $priorities[ $term->term_id ];
			}

			$all_card_ids_formatter = implode( ',', array_fill( 0, count( $all_card_ids ), '%d' ) );
			$assignees_cache_key = "card_assignees_$card_ids_cache_key";
			$assignees           = wp_cache_get( $assignees_cache_key, $cache_group );
			if ( false === $assignees ) {
				$assignees = $wpdb->get_results(
					$wpdb->prepare( "
						SELECT
							assignee.*,
							user.display_name,
							user.user_email
						FROM
							{$wpdb->prefix}zenboards_card_assignees assignee
							INNER JOIN $wpdb->users user ON user.ID = assignee.user_id
						WHERE
							assignee.card_id IN ($all_card_ids_formatter)
					", ...$all_card_ids )
				);
				wp_cache_set( $assignees_cache_key, $assignees, $cache_group );
			}

			foreach ( $assignees as $assignee ) {
				$all_card_data[ (int) $assignee->card_id ]['assignees'][] = [
					'id'     => (int) $assignee->user_id,
					'name'   => $assignee->display_name,
					'avatar' => get_avatar_url( $assignee->user_email, [ 'size' => 96 ] ),
				];
			}
		}

		$active_sprint_ids = [];
		if ( 'scrum' === $board->get_board_type() && Helper::has_pro() ) {
			try {
				$active_sprint_ids = ( new SprintCollection( [
					'per_page' => - 1,
					'fields'   => 'ids',
					'where'    => [
						[
							'key'   => 'board_id',
							'value' => $board_id,
						],
						[
							'key'   => 'is_active',
							'value' => 1,
						],
					],
				] ) )->get_results();
			} catch ( ZenboardsInvalidArgumentException $e ) {
				Helper::error_log( $e->getMessage() );
			}
		}

		foreach ( $all_card_data as $all_card_datum ) {
			if ( 'scrum' === $board->get_board_type() && ( 0 === $all_card_datum['sprint_id'] || ! in_array( $all_card_datum['sprint_id'], $active_sprint_ids, true ) ) ) {
				continue;
			}
			$response['columns'][ $all_card_datum['column_id'] ]['cards'][] = $all_card_datum;
		}

		if ( 'scrum' === $board->get_board_type() ) {
			$backlog_cards = [];
			foreach ( $all_card_data as $all_card_datum ) {
				if ( 0 === $all_card_datum['sprint_id'] ) {
					$backlog_cards[] = $all_card_datum;
				}
			}

			$response['backlog_cards'] = $backlog_cards;
			$sprint_cache_key          = "board_sprints_$board_id";
			$sprint_cache_group        = "zenboards_pro_sprints";
			$sprints                   = wp_cache_get( $sprint_cache_key, $sprint_cache_group );
			if ( false === $sprints ) {
				$sprints = $wpdb->get_results(
					$wpdb->prepare( "
					SELECT * FROM {$wpdb->prefix}zenboards_pro_sprints WHERE is_completed = 0 AND board_id = %d
				", $board_id )
				);
				wp_cache_set( $sprint_cache_key, $sprints, $sprint_cache_group );
			}

			$sprints_data = [];
			foreach ( $sprints as $sprint ) {
				$sprints_data[ (int) $sprint->id ] = [
					'id'           => (int) $sprint->id,
					'board_id'     => $board_id,
					'title'        => $sprint->title,
					'goal'         => $sprint->goal,
					'start_date'   => ! empty( $sprint->start_date ) ? get_date_from_gmt( $sprint->start_date ) : null,
					'end_date'     => ! empty( $sprint->end_date ) ? get_date_from_gmt( $sprint->end_date ) : null,
					'is_active'    => (bool) $sprint->is_active,
					'is_completed' => (bool) $sprint->is_completed,
					'cards'        => []
				];
			}
			foreach ( $all_card_data as $all_card_datum ) {
				if ( 0 === $all_card_datum['sprint_id'] ) {
					continue;
				}
				$sprints_data[ $all_card_datum['sprint_id'] ]['cards'][] = $all_card_datum;
			}

			$response['sprints'] = array_values( $sprints_data );
		}

		$response['columns'] = array_values( $response['columns'] );
		wp_cache_set( $cache_key, $response, $cache_group );

		return rest_ensure_response( $response );
	}

	private function get_board_array( Board $board ): array {
		$data = $board->get_data();
		unset( $data['settings'] );

		return array_merge( $data, [
			'id'                  => $board->get_id(),
			'completed_column_id' => $board->get_completed_column_id(),
			'created_at'          => $board->get_date_created_at() ? $board->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
			'updated_at'          => $board->get_date_updated_at() ? $board->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
		] );
	}
}
