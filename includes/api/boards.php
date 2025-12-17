<?php

namespace ZenBoards\API;

use WP_REST_Request;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Classes\PermissionResolver;
use ZenBoards\Collections\BoardCollection;
use ZenBoards\Collections\RoleCollection;
use ZenBoards\Collections\TaskAttachmentCollection;
use ZenBoards\Entities\Board;
use ZenBoards\Entities\Column;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use WP_REST_Controller;
use WP_REST_Server;
use WP_Error;
use ZenBoards\Entities\TaskAttachment;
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
					'schema'              => [ $this, 'get_item_schema' ],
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
				'description' => apply_filters( 'the_content', $card_object->post_content ),
				'sort_order'  => absint( $card_object->sort_order ),
				'due_date'    => ! empty( $card_object->due_date ) ? get_date_from_gmt( $card_object->due_date, 'Y-m-d' ) : null,
				'assignees'   => [],
				'comments'    => [],
				'activity'    => [],
				'priority'    => null,
				'labels'      => [],
				'attachments' => [],
				'checklists'  => []
			];
		}

		if ( ! empty( $all_task_ids ) ) {
			$card_ids_cache_key = md5( wp_json_encode( $all_card_ids ) );
			$terms              = wp_get_object_terms(
				$all_task_ids,
				[ 'zenboards_label', 'zenboards_priority' ],
				[
					'fields' => 'all_with_object_id',
				]
			);
			foreach ( $terms as $term ) {
				if ( 'zenboards_label' === $term->taxonomy ) {
					$all_card_data[ $task_card_map[ absint( $term->object_id ) ] ]['labels'][] = $labels[ $term->term_id ];
				} else if ( 'zenboards_priority' === $term->taxonomy ) {
					$all_card_data[ $task_card_map[ absint( $term->object_id ) ] ]['priority'] = $priorities[ $term->term_id ];
				}
			}

			try {
				/** @var TaskAttachment[] $attachments */
				$attachments = ( new TaskAttachmentCollection( [
					'per_page' => - 1,
					'where'    => [
						[
							'key'      => 'task_id',
							'value'    => $all_task_ids,
							'operator' => 'IN'
						]
					]
				] ) )->get_results();
			} catch ( ZenboardsInvalidArgumentException $e ) {
				$attachments = [];
			}
			foreach ( $attachments as $attachment ) {
				$all_card_data[ $task_card_map[ $attachment->get_task_id() ] ]['attachments'][] = [
					'id'        => $attachment->get_task_id(),
					'file_url'  => $attachment->get_file_url(),
					'file_name' => $attachment->get_file_name(),
					'file_type' => $attachment->get_file_type(),
					'file_size' => $attachment->get_file_size(),
					'date'      => $attachment->get_date_created_at(),
				];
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

			$all_checklist_data          = [];
			$checklist_group_cache_key   = "card_checklist_groups_$card_ids_cache_key";
			$checklist_group_cache_group = "zenboards_task_checklist_groups";
			$checklist_groups            = wp_cache_get( $checklist_group_cache_key, $checklist_group_cache_group );
			if ( false === $checklist_groups ) {
				$checklist_groups = $wpdb->get_results(
					$wpdb->prepare( "
						SELECT * FROM {$wpdb->prefix}zenboards_task_checklist_groups WHERE card_id IN ($all_card_ids_formatter)
					", ...$all_card_ids )
				);
				wp_cache_set( $checklist_group_cache_key, $checklist_groups, $checklist_group_cache_group );
			}
			foreach ( $checklist_groups as $checklist_group ) {
				$all_checklist_data[ (int) $checklist_group->id ] = [
					'id'      => (int) $checklist_group->id,
					'card_id' => (int) $checklist_group->card_id,
					'label'   => $checklist_group->label,
					'items'   => []
				];
			}

			$checklist_items_cache_key   = "card_checklist_items_$card_ids_cache_key";
			$checklist_items_cache_group = "zenboards_task_checklists";
			$checklists                  = wp_cache_get( $checklist_items_cache_key, $checklist_items_cache_group );
			if ( false === $checklists ) {
				$checklists = $wpdb->get_results(
					$wpdb->prepare( "
						SELECT * FROM {$wpdb->prefix}zenboards_task_checklists WHERE card_id IN ($all_card_ids_formatter)
					", ...$all_card_ids )
				);
				wp_cache_set( $checklist_items_cache_key, $checklists, $checklist_items_cache_group );
			}
			foreach ( $checklists as $checklist ) {
				$all_checklist_data[ (int) $checklist->checklist_group_id ]['items'][] = [
					'id'         => (int) $checklist->id,
					'label'      => $checklist->label,
					'is_checked' => (bool) $checklist->is_checked,
					'created_at' => ! empty( $checklist->created_at ) ? get_date_from_gmt( $checklist->created_at ) : null,
					'updated_at' => ! empty( $checklist->updated_at ) ? get_date_from_gmt( $checklist->updated_at ) : null,
				];
			}
			foreach ( $all_checklist_data as $checklist_group ) {
				$all_card_data[ $checklist_group['card_id'] ]['checklists'][] = $checklist_group;
			}

			$comments = array_map( function ( $comment ) {
				return [
					'id'        => (int) $comment->comment_ID,
					'task_id'   => (int) $comment->comment_post_ID,
					'content'   => $comment->comment_content,
					'date_time' => get_comment_date( 'Y-m-d H:i', $comment ),
					'author'    => $comment->comment_author,
					'avatar'    => get_avatar_url( $comment->user_id, [ 'size' => 96 ] ),
				];
			}, get_comments( [
				'post__in' => $all_task_ids,
				'type'     => 'task_comment',
				'status'   => 'approve',
				'orderby'  => 'comment_ID',
				'order'    => 'DESC',
			] ) );
			foreach ( $comments as $comment ) {
				$all_card_data[ $task_card_map[ $comment['task_id'] ] ]['comments'][] = $comment;
			}

			$activities = array_map( function ( $comment ) {
				return [
					'id'        => (int) $comment->comment_ID,
					'task_id'   => (int) $comment->comment_post_ID,
					'content'   => $comment->comment_content,
					'date_time' => get_comment_date( 'Y-m-d H:i', $comment ),
					'author'    => $comment->comment_author,
					'avatar'    => get_avatar_url( $comment->user_id, [ 'size' => 96 ] ),
				];
			}, get_comments( [
				'post__in' => $all_task_ids,
				'type'     => 'activity',
				'status'   => 'approve',
				'orderby'  => 'comment_ID',
				'order'    => 'DESC',
			] ) );
			foreach ( $activities as $activity ) {
				$all_card_data[ $task_card_map[ $activity['task_id'] ] ]['activity'][] = $activity;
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

	public function get_item_schema(): array {
		return [
			'$schema'    => 'http://json-schema.org/draft-04/schema#',
			'type'       => 'object',
			'properties' => [
				'id'           => [
					'description' => __( 'Unique identifier for the board.', 'zenboards' ),
					'type'        => 'integer',
					'context'     => [ 'view', 'edit' ],
				],
				'project_id'   => [
					'description' => __( 'Unique identifier for the project.', 'zenboards' ),
					'type'        => 'integer',
					'context'     => [ 'view', 'edit' ],
				],
				'folder_id'    => [
					'description' => __( 'Unique identifier for the folder.', 'zenboards' ),
					'type'        => 'integer',
					'context'     => [ 'view', 'edit' ],
				],
				'title'        => [
					'description' => __( 'The title of the board.', 'zenboards' ),
					'type'        => 'string',
					'context'     => [ 'view', 'edit' ],
				],
				'icon_color'   => [
					'description' => __( 'The icon color of the board.', 'zenboards' ),
					'type'        => 'string',
					'context'     => [ 'view', 'edit' ],
				],
				'board_type'   => [
					'description' => __( 'The type of the board.', 'zenboards' ),
					'type'        => 'string',
					'context'     => [ 'view', 'edit' ],
				],
				'board_status' => [
					'description' => __( 'The status of the board.', 'zenboards' ),
					'type'        => 'string',
					'context'     => [ 'view', 'edit' ],
				],
				'is_private'   => [
					'type'        => 'integer',
					'description' => __( 'Is private?', 'zenboards' ),
				],
				'owner_id'     => [
					'type'        => 'integer',
					'description' => __( 'Owner user ID', 'zenboards' ),
				],
				'created_at'   => [
					'type'        => 'string',
					'format'      => 'date-time',
					'description' => __( 'Creation datetime', 'zenboards' ),
				],
				'updated_at'   => [
					'type'        => 'string',
					'format'      => 'date-time',
					'description' => __( 'Update datetime', 'zenboards' ),
				],
				'columns'      => [
					'description' => __( 'List of columns for this board.', 'zenboards' ),
					'type'        => 'array',
					'context'     => [ 'view' ],
					'items'       => [
						'type'       => 'object',
						'required'   => [ 'id', 'title', 'cards' ],
						'properties' => [
							'id'         => [
								'description' => __( 'Column ID.', 'zenboards' ),
								'type'        => 'integer',
							],
							'board_id'   => [
								'description' => __( 'Unique identifier for the board.', 'zenboards' ),
								'type'        => 'integer',
							],
							'sort_order' => [
								'description' => __( 'Column position in the board.', 'zenboards' ),
								'type'        => 'integer',
							],
							'title'      => [
								'description' => __( 'Column title.', 'zenboards' ),
								'type'        => 'string',
							],
							'cards'      => [
								'description' => __( 'Cards inside this column.', 'zenboards' ),
								'type'        => 'array',
								'items'       => [
									'type'       => 'object',
									'required'   => [ 'id', 'title', 'date_time', 'assignees' ],
									'properties' => [
										'id'                   => [
											'description' => __( 'ID of the card.', 'zenboards' ),
											'type'        => 'integer',
										],
										'task_id'              => [
											'description' => __( 'ID of the task.', 'zenboards' ),
											'type'        => 'integer',
										],
										'column_id'            => [
											'description' => __( 'Column ID.', 'zenboards' ),
											'type'        => 'integer',
										],
										'board_id'             => [
											'description' => __( 'Unique identifier for the board.', 'zenboards' ),
											'type'        => 'integer',
										],
										'title'                => [
											'description' => __( 'Card title (task title).', 'zenboards' ),
											'type'        => 'string',
										],
										'sort_order'           => [
											'description' => __( 'Card position in the column.', 'zenboards' ),
											'type'        => 'integer',
										],
										'due_date'             => [
											'description' => __( 'Due date of this card.', 'zenboards' ),
											'type'        => 'string',
										],
										'assignees'            => [
											'description' => __( 'List of assigned users.', 'zenboards' ),
											'type'        => 'array',
											'items'       => [
												'type'       => 'object',
												'properties' => [
													'id'     => [
														'type'        => 'integer',
														'description' => __( 'User ID.', 'zenboards' ),
													],
													'name'   => [
														'type'        => 'string',
														'description' => __( 'User display name.', 'zenboards' ),
													],
													'avatar' => [
														'type'        => 'string',
														'description' => __( 'User avatar url.', 'zenboards' ),
													],
												],
											],
										],
										'description'          => [
											'type'        => 'string',
											'description' => __( 'Full description of the task.', 'zenboards' ),
										],
										'description_rendered' => [
											'type'        => 'string',
											'description' => __( 'Full rendered description of the task.', 'zenboards' ),
										],
										'comments'             => [
											'type'  => 'array',
											'items' => [
												'type'       => 'object',
												'properties' => [
													'id'      => [ 'type' => 'integer' ],
													'user_id' => [ 'type' => 'integer' ],
													'content' => [ 'type' => 'string' ],
													'date'    => [ 'type' => 'datetime' ],
													'avatar'  => [ 'type' => 'string' ],
													'author'  => [ 'type' => 'string' ],
												],
											],
										],
										'activity'             => [
											'type'  => 'array',
											'items' => [
												'type'       => 'object',
												'properties' => [
													'id'        => [ 'type' => 'integer' ],
													'content'   => [ 'type' => 'string' ],
													'date_time' => [ 'type' => 'string' ],
													'author'    => [ 'type' => 'string' ],
													'avatar'    => [ 'type' => 'string' ],
												],
											],
										],
										'priority'             => [
											'type'  => 'array',
											'items' => [
												'type'       => 'object',
												'properties' => [
													'id'   => [ 'type' => 'integer' ],
													'name' => [ 'type' => 'string' ],
													'slug' => [ 'type' => 'string' ],
												],
											],
										],
										'labels'               => [
											'type'  => 'array',
											'items' => [
												'type'       => 'object',
												'properties' => [
													'id'         => [ 'type' => 'integer' ],
													'name'       => [ 'type' => 'string' ],
													'bg_color'   => [ 'type' => 'string' ],
													'text_color' => [ 'type' => 'string' ],
												],
											],
										],
										'attachments'          => [
											'type'  => 'array',
											'items' => [
												'type'       => 'object',
												'properties' => [
													'id'        => [ 'type' => 'integer' ],
													'file_url'  => [ 'type' => 'string' ],
													'file_name' => [ 'type' => 'string' ],
													'file_type' => [ 'type' => 'string' ],
													'file_size' => [ 'type' => 'integer' ],
													'date'      => [ 'type' => 'string' ],
												],
											],
										],
										'checklist'            => [
											'type'  => 'array',
											'items' => [
												'type'       => 'object',
												'properties' => [
													'id'         => [ 'type' => 'integer' ],
													'label'      => [ 'type' => 'string' ],
													'is_checked' => [ 'type' => 'boolean' ],
													'sort_order' => [ 'type' => 'integer' ],
												],
											],
										],
									],
								],
							],
						],
					],
				],
				'labels'       => [
					'type'  => 'array',
					'items' => [
						'type'       => 'object',
						'properties' => [
							'id'         => [ 'type' => 'integer' ],
							'bg_color'   => [ 'type' => 'string' ],
							'text_color' => [ 'type' => 'string' ],
							'name'       => [ 'type' => 'string' ],
						],
					],
				],
			],
		];
	}

	public function get_collection_schema(): array {
		return [
			'$schema' => 'http://json-schema.org/draft-04/schema#',
			'type'    => 'array',
			'items'   => [
				'type'       => 'object',
				'properties' => [
					'id'           => [
						'type'        => 'integer',
						'description' => __( 'Board ID', 'zenboards' ),
					],
					'project_id'   => [
						'description' => __( 'Unique identifier for the project.', 'zenboards' ),
						'type'        => 'integer',
						'context'     => [ 'view', 'edit' ],
					],
					'folder_id'    => [
						'description' => __( 'Unique identifier for the folder.', 'zenboards' ),
						'type'        => 'integer',
						'context'     => [ 'view', 'edit' ],
					],
					'title'        => [
						'type'        => 'string',
						'description' => __( 'Board title', 'zenboards' ),
					],
					'icon_color'   => [
						'type'        => 'string',
						'description' => __( 'Icon color', 'zenboards' ),
					],
					'board_type'   => [
						'type'        => 'string',
						'description' => __( 'Board type', 'zenboards' ),
					],
					'board_status' => [
						'type'        => 'string',
						'description' => __( 'Board status', 'zenboards' ),
					],
					'owner_id'     => [
						'type'        => 'integer',
						'description' => __( 'Owner user ID', 'zenboards' ),
					],
					'is_private'   => [
						'type'        => 'integer',
						'description' => __( 'Is private?', 'zenboards' ),
					],
					'created_at'   => [
						'type'        => 'string',
						'format'      => 'date-time',
						'description' => __( 'Creation datetime', 'zenboards' ),
					],
					'updated_at'   => [
						'type'        => 'string',
						'format'      => 'date-time',
						'description' => __( 'Update datetime', 'zenboards' ),
					],
				],
			],
		];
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
