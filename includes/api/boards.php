<?php

namespace ZenBoards\API;

use WP_REST_Request;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Classes\PermissionResolver;
use ZenBoards\Collections\BoardCollection;
use ZenBoards\Collections\CardCollection;
use ZenBoards\Collections\RoleCollection;
use ZenBoards\Entities\Board;
use ZenBoards\Entities\Card;
use ZenBoards\Entities\Column;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use WP_REST_Controller;
use WP_REST_Server;
use WP_Error;
use ZenBoards\Utils\Helper;
use ZenBoardsPro\Collections\SprintCollection;
use ZenBoardsPro\Entities\Sprint;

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

		$column_ids = array_map( fn( $column ) => $column->get_id(), $columns );

		$response['columns'] = [];
		foreach ( $columns as $column ) {
			$response['columns'][ $column->get_id() ] = [
				'id'         => $column->get_id(),
				'sort_order' => $column->get_sort_order(),
				'board_id'   => $board_id,
				'title'      => $column->get_title(),
				'color'      => $column->get_color(),
				'cards'      => [],
			];
		}

		global $wpdb;
		$card_query           = $wpdb->prepare( "
			SELECT card.*, post.* 
				FROM {$wpdb->prefix}zenboards_cards card
				    INNER JOIN $wpdb->posts post ON card.task_id = post.ID
				WHERE archived = 0 AND board_id = %d", $board_id );

		$search   = $request->get_param( 'search' );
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

		$card_objects  = $wpdb->get_results( $card_query );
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
			$all_task_ids_formatter = implode( ',', array_fill( 0, count( $all_task_ids ), '%d' ) );
			$terms                  = $wpdb->get_results(
				$wpdb->prepare( "
				SELECT
					tr.object_id,
					t.term_id,
					tt.taxonomy
				FROM
					$wpdb->terms t
					JOIN $wpdb->term_taxonomy tt ON tt.term_id = t.term_id
					JOIN $wpdb->term_relationships tr ON tr.term_taxonomy_id = tt.term_taxonomy_id
				WHERE
					tt.taxonomy IN ('zenboards_label', 'zenboards_priority')
					AND tr.object_id IN ($all_task_ids_formatter)
			", ...$all_task_ids )
			);
			foreach ( $terms as $term ) {
				if ( 'zenboards_label' === $term->taxonomy ) {
					$all_card_data[ $task_card_map[ absint( $term->object_id ) ] ]['labels'][] = $labels[ absint( $term->term_id ) ];
				} else if ( 'zenboards_priority' === $term->taxonomy ) {
					$all_card_data[ $task_card_map[ absint( $term->object_id ) ] ]['priority'] = $priorities[ absint( $term->term_id ) ];
				}
			}

			$attachments = $wpdb->get_results(
				$wpdb->prepare( "
				SELECT * FROM {$wpdb->prefix}zenboards_task_attachments WHERE task_id IN ($all_task_ids_formatter)
			", ...$all_task_ids )
			);
			foreach ( $attachments as $attachment ) {
				$all_card_data[ $task_card_map[ absint( $attachment->task_id ) ] ]['attachments'][] = [
					'id'        => (int) $attachment->id,
					'file_url'  => $attachment->file_url,
					'file_name' => $attachment->file_name,
					'file_type' => $attachment->file_type,
					'file_size' => $attachment->file_size,
					'date'      => $attachment->created_at,
				];
			}

			$all_card_ids_formatter = implode( ',', array_fill( 0, count( $all_card_ids ), '%d' ) );
			$assignees              = $wpdb->get_results(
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
			foreach ( $assignees as $assignee ) {
				$all_card_data[ (int) $assignee->card_id ]['assignees'][] = [
					'id'     => (int) $assignee->user_id,
					'name'   => $assignee->display_name,
					'avatar' => get_avatar_url( $assignee->user_email, [ 'size' => 96 ] ),
				];
			}

			$all_checklist_data = [];
			$checklist_groups   = $wpdb->get_results(
				$wpdb->prepare( "
				SELECT * FROM {$wpdb->prefix}zenboards_task_checklist_groups WHERE card_id IN ($all_card_ids_formatter)
			", ...$all_card_ids )
			);
			foreach ( $checklist_groups as $checklist_group ) {
				$all_checklist_data[ (int) $checklist_group->id ] = [
					'id'      => (int) $checklist_group->id,
					'card_id' => (int) $checklist_group->card_id,
					'label'   => $checklist_group->label,
					'items'   => []
				];
			}
			$checklists = $wpdb->get_results(
				$wpdb->prepare( "
				SELECT * FROM {$wpdb->prefix}zenboards_task_checklists WHERE card_id IN ($all_card_ids_formatter)
			", ...$all_card_ids )
			);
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
		if ( 'scrum' === $board->get_board_type() ) {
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

//			if ( ! empty( $active_sprint_ids ) ) {
//				$active_sprint_ids_formatter = implode( ',', array_fill( 0, count( $active_sprint_ids ), '%d' ) );
//				$card_query                  .= $wpdb->prepare( " AND sprint_id IN ($active_sprint_ids_formatter)", ...$active_sprint_ids );
//			}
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
			$sprints                   = $wpdb->get_results(
				$wpdb->prepare( "
					SELECT * FROM {$wpdb->prefix}zenboards_pro_sprints WHERE is_completed = 0 AND board_id = %d
				", $board_id )
			);
			$sprints_data              = [];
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

		$user_id = get_current_user_id();
		if ( $user_id ) {
			$recently_open = get_user_meta( $user_id, 'zenboards_recently_open', true );
			$recently_open = is_array( $recently_open ) ? $recently_open : [];
			$board_id      = (int) $response['id'];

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
							'board_type' => $response['board_type'],
						],
					];
					$recently_open     = array_merge( $new_recently_open, $recently_open );
				}
			} else {
				$recently_open[] = [
					'board_id'   => $board_id,
					'board_type' => $response['board_type'],
				];
			}

			update_user_meta( $user_id, 'zenboards_recently_open', $recently_open );
		}

		$response['columns'] = array_values( $response['columns'] );

		return rest_ensure_response( $response );
	}

	private function normalize_terms( $terms ): array {
		return array_map( function ( $term ) {
			return [
				'id'   => (int) $term->term_id,
				'name' => $term->name,
				'slug' => $term->slug,
			];
		}, $terms );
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

	/**
	 * @param int $board_id
	 * @param Card[] $cards
	 *
	 * @return array
	 */
	private function get_card_data( int $board_id, array $cards = [] ): array {
		$card_data = [];
		foreach ( $cards as $card ) {
			$task_id = $card->get_task_id();
			$task    = $card->get_task();
			if ( empty( $task ) ) {
				continue;
			}

			$task_description = apply_filters( 'the_content', $task->post_content );
			$priority         = get_the_terms( $task_id, ZENBOARDS_PLUGIN_SLUG . '_priority' ) ?: [];
			$labels           = get_the_terms( $task_id, ZENBOARDS_PLUGIN_SLUG . '_label' ) ?: [];

			$priority_data = $this->normalize_terms( $priority );
			$priority_data = reset( $priority_data ) ?? null;

			$labels_data = array_map( function ( $term ) {
				return [
					'id'         => (int) $term->term_id,
					'name'       => $term->name,
					'slug'       => $term->slug,
					'bg_color'   => get_term_meta( $term->term_id, 'bg_color', true ) ?: '#cccccc',
					'text_color' => get_term_meta( $term->term_id, 'text_color', true ) ?: '#000000',
				];
			}, $labels );

			$attachments = array_map( function ( $attachment ) {
				return [
					'id'        => $attachment->get_id(),
					'file_url'  => $attachment->get_file_url(),
					'file_name' => $attachment->get_file_name(),
					'file_type' => $attachment->get_file_type(),
					'file_size' => $attachment->get_file_size(),
					'date'      => $attachment->get_date_created_at(),
				];
			}, $card->get_attachments() );

			$assignee_list = array_map( function ( $assignee ) {
				return [
					'id'     => $assignee->get_user_id(),
					'name'   => get_the_author_meta( 'display_name', $assignee->get_user_id() ),
					'avatar' => get_avatar_url( $assignee->get_user_id(), [ 'size' => 96 ] ),
				];
			}, $card->get_assignees() );

			$checklist_groups = array_map( function ( $checklist_group ) {
				return [
					'id'      => $checklist_group->get_id(),
					'card_id' => $checklist_group->get_card_id(),
					'label'   => $checklist_group->get_label(),
					'items'   => array_map( fn( $checklist ) => array_merge( $checklist->get_data(), [
						'id'         => $checklist->get_id(),
						'created_at' => ! empty( $checklist->get_date_created_at() ) ? $checklist->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
						'updated_at' => ! empty( $checklist->get_date_updated_at() ) ? $checklist->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
					] ), $checklist_group->get_checklists() ),
				];
			}, $card->get_checklist_groups() );

			$comment_data = array_map( function ( $comment ) {
				return [
					'id'        => (int) $comment->comment_ID,
					'content'   => $comment->comment_content,
					'date_time' => get_comment_date( 'Y-m-d H:i', $comment ),
					'author'    => $comment->comment_author,
					'avatar'    => get_avatar_url( $comment->user_id, [ 'size' => 96 ] ),
				];
			}, Helper::get_card_comments( $task_id ) );

			$activity_data = array_map( function ( $comment ) {
				return [
					'id'        => (int) $comment->comment_ID,
					'content'   => $comment->comment_content,
					'date_time' => get_comment_date( 'Y-m-d H:i', $comment ),
					'author'    => $comment->comment_author,
					'avatar'    => get_avatar_url( $comment->user_id, [ 'size' => 96 ] ),
				];
			}, Helper::get_card_activities( $task_id ) );

			$card_data[] = [
				'id'                   => $card->get_id(),
				'column_id'            => $card->get_column_id(),
				'board_id'             => $board_id,
				'task_id'              => $card->get_task_id(),
				'sprint_id'            => $card->get_sprint_id(),
				'title'                => $task->post_title,
				'description_rendered' => get_post_meta( $task_id, 'task_rendered', true ),
				'description'          => $task_description,
				'sort_order'           => $card->get_sort_order(),
				'due_date'             => $card->get_due_date() ? $card->get_due_date()->format( 'Y-m-d' ) : '',
				'assignees'            => $assignee_list,
				'comments'             => $comment_data,
				'activity'             => $activity_data,
				'priority'             => $priority_data,
				'labels'               => $labels_data,
				'attachments'          => $attachments,
				'checklists'           => $checklist_groups,
			];
		}

		return $card_data;
	}

	private function get_sprints( int $board_id, WP_REST_Request $request ): array {
		if ( ! $board_id ) {
			return [];
		}

		$assignee_ids     = [];
		$has_not_assigned = false;
		if ( ! empty( $request->get_param( 'assignee_ids' ) ) ) {
			$assignee_ids     = explode( ',', $request->get_param( 'assignee_ids' ) );
			$has_not_assigned = in_array( 'not-assigned', $assignee_ids, true );
			$assignee_ids     = array_map( 'absint', $assignee_ids );
			$assignee_ids     = array_filter( $assignee_ids );
		}

		$search = $request->get_param( 'search' );

		try {
			$sprints = new SprintCollection( [
				'per_page' => - 1,
				'where'    => [
					[
						'key'   => 'board_id',
						'value' => $board_id,
					],
					[
						'key'   => 'is_completed',
						'value' => false,
					],
				],
			] );

			return array_map( function ( Sprint $sprint ) use ( $assignee_ids, $has_not_assigned, $search, $board_id ) {
				$card_ids = [];
				if ( ! empty( $search ) ) {
					$card_ids = $this->get_card_ids_for_sprint( $sprint->get_id(), $search );
				}

				$conditions = [
					[
						'key'   => 'sprint_id',
						'value' => $sprint->get_id(),
					],
					[
						'key'   => 'archived',
						'value' => 0,
					]
				];
				if ( ! empty( $card_ids ) ) {
					$conditions[] = [
						'key'     => 'id',
						'value'   => $card_ids,
						'compare' => 'IN',
					];
				}

				if ( ! empty( $assignee_ids ) ) {
					$cards = CardCollection::get_cards_by_assignee( $assignee_ids, $conditions );
				} else {
					$cards = ( new CardCollection( [
						'per_page' => - 1,
						'where'    => $conditions,
						'orderby'  => 'sort_order',
					] ) )->get_results() ?? [];
				}

				if ( $has_not_assigned ) {
					$no_assignee_cards = $this->get_cards_no_assignee_sprint( $sprint->get_id() );
					if ( ! empty( $card_ids ) ) {
						$no_assignee_cards = array_filter( $no_assignee_cards, function ( $card ) use ( $card_ids ) {
							return in_array( $card->get_id(), $card_ids, true );
						} );
					}
					$cards = array_merge( $cards, $no_assignee_cards );
				}

				usort( $cards, function ( $a, $b ) {
					return $b->get_sort_order() <=> $a->get_sort_order();
				} );

				return array_merge( $sprint->get_data(), [
					'id'         => $sprint->get_id(),
					'start_date' => $sprint->get_start_date() ? $sprint->get_start_date()->format( 'Y-m-d H:i:s' ) : null,
					'end_date'   => $sprint->get_end_date() ? $sprint->get_end_date()->format( 'Y-m-d H:i:s' ) : null,
					'cards'      => $this->get_card_data( $board_id, $cards ),
				] );
			}, $sprints->get_results() );
		} catch ( ZenboardsInvalidArgumentException $e ) {
			return [];
		}
	}

	/**
	 * @throws ZenboardsInvalidArgumentException
	 */
	private function get_cards_no_assignee_sprint( int $sprint_id ): array {
		global $wpdb;
		// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
		$results = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT
							c.id
						FROM
							{$wpdb->prefix}zenboards_cards AS c
							LEFT JOIN {$wpdb->prefix}zenboards_card_assignees AS ca ON ca.card_id = c.id
						WHERE
							ca.card_id IS NULL AND c.sprint_id = %d AND c.archived = 0", $sprint_id
			)
		);
		// phpcs:enable

		$card_ids = array_map( fn( $result ) => $result->id, $results );
		if ( empty( $card_ids ) ) {
			return [];
		}

		return ( ( new CardCollection( [
			'per_page' => - 1,
			'where'    => [
				[
					'key'     => 'id',
					'value'   => $card_ids,
					'compare' => 'IN',
				],
			],
		] ) )->get_results() ?? [] );
	}

	/**
	 * @param int $board_id
	 * @param string $search
	 *
	 * @return Int[]
	 */
	private function get_card_ids_for_sprint( int $sprint_id, string $search = '' ): array {
		$cache_key   = 'zenboards_card_ids_for_sprint_' . $sprint_id . '_' . $search;
		$cache_group = 'zenboards_cards';
		$has_cache   = wp_cache_get( $cache_key, $cache_group );

		$card_ids = [];
		if ( is_array( $has_cache ) ) {
			$card_ids = $has_cache;
		}

		if ( ! empty( $search ) ) {
			$search = '%' . $search . '%';
		}

		if ( empty( $card_ids ) ) {
			global $wpdb;
			// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery
			$results  = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT
							card.id
						FROM
							$wpdb->posts AS post
							INNER JOIN wp_zenboards_cards card ON post.ID = card.task_id AND card.sprint_id = %d AND card.archived = 0
						WHERE
							post.post_title LIKE %s
							OR post.post_content LIKE %s",
					$sprint_id,
					$search,
					$search,
				)
			); // phpcs:enable
			$card_ids = array_map( fn( $result ) => absint( $result->id ), $results );
			wp_cache_set( $cache_key, $card_ids, $cache_group );
		}

		return $card_ids;
	}
}
