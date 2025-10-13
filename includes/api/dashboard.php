<?php

namespace ZenBoards\API;

use stdClass;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use WP_REST_Server;
use WP_REST_Request;
use ZenBoards\Utils\Helper;
use ZenBoards\WpOrm\DB;

class Dashboard {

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
		$self->rest_base = 'dashboard';
		add_action( 'rest_api_init', [ $self, 'register_routes' ] );
	}

	public function register_routes() {
		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/overview',
			[
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'get_overview' ],
					'permission_callback' => [ $this, 'can_view_overview' ],
					'args'                => [],
					'schema'              => [ $this, 'get_overview_schema' ],
				],
			]
		);
		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/status-overview',
			[
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'get_status_overview' ],
					'permission_callback' => [ $this, 'can_view_overview' ],
					'args'                => [],
					'schema'              => [
						'$schema' => 'http://json-schema.org/draft-04/schema#',
						'title'   => __( 'Dashboard Status Overview', 'zenboards' ),
						'type'    => 'array',
						'items'   => [
							'type'       => 'object',
							'properties' => [
								'title'      => 'string',
								'slug'       => 'string',
								'card_count' => 'integer',
							]
						]
					],
				],
			]
		);
		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/current-week-tasks',
			[
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'get_current_week_tasks' ],
					'permission_callback' => [ $this, 'can_view_overview' ],
					'args'                => [],
					'schema'              => [ $this, 'get_current_week_schema' ],
				],
			]
		);
	}

	public function can_view_overview( WP_REST_Request $request ): bool {
		// @TODO - Check current user's role
		return is_user_logged_in();
	}

	public function get_overview_schema() {
		return Helper::config( 'api_schemas.dashboard_overview' );
	}

	public function get_overview() {
		global $wpdb;
		$result = $wpdb->get_row(
			$wpdb->prepare(
				"SELECT
						  SUM(IF(cnt > 0, 1, 0)) AS assigned_count,
						  SUM(IF(cnt = 0, 1, 0)) AS unassigned_count,
						  SUM(IF(t.is_completed = 0, 1, 0)) AS in_progress_count,
						  SUM(IF(t.is_completed = 1, 1, 0)) AS completed_count
						FROM (
						  SELECT c.id, c.is_completed, COUNT(ca.card_id) AS cnt
						  FROM {$wpdb->prefix}zenboards_cards c
						  LEFT JOIN {$wpdb->prefix}zenboards_card_assignees ca
						    ON c.id = ca.card_id
						  GROUP BY c.id
						) AS t;"
			)
		);

		if ( ! $result instanceof stdClass ) {
			wp_send_json( (object) [
				'assigned_count'    => 0,
				'unassigned_count'  => 0,
				'in_progress_count' => 0,
				'completed_count'   => 0,
			] );
		}

		$result->assigned_count    = (int) $result->assigned_count;
		$result->unassigned_count  = (int) $result->unassigned_count;
		$result->in_progress_count = (int) $result->in_progress_count;
		$result->completed_count   = (int) $result->completed_count;

		wp_send_json( $result );
	}

	public function get_status_overview() {
		global $wpdb;

		return $wpdb->get_results( "SELECT
				col.title,
				col.slug,
				COUNT(c.id) AS card_count
			FROM
				{$wpdb->prefix}zenboards_columns col
				INNER JOIN {$wpdb->prefix}zenboards_cards c ON c.column_id = col.id
				GROUP BY col.title, col.slug" );
	}

	public function get_current_week_schema() {
		return Helper::config( 'api_schemas.tasks' );
	}

	public function get_current_week_tasks() {
		$weekend = get_weekstartend( current_time( 'mysql' ) );

		global $wpdb;
		$results = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT
							p.ID as task_id,
							p.post_title,
							c.due_date,
							c.id as card_id,
							c.board_id as board_id,
							c.column_id as column_id,
							c.sort_order as sort_order
						FROM
							$wpdb->posts p
							INNER JOIN {$wpdb->prefix}zenboards_cards c
						WHERE
							p.post_type = 'zenboards_task'
							AND p.post_date >= %s ORDER BY p.ID DESC LIMIT 5", date( 'Y-m-d H:i:s', $weekend['start'] )
			)
		);

		$card_data = [];
		$columns   = [];
		foreach ( $results as $result ) {
			$task_id = (int) $result->task_id;

			if ( ! get_post( $task_id ) ) {
				continue;
			}

			$task_title       = get_the_title( $task_id );
			$task_description = apply_filters( 'the_content', get_post_field( 'post_content', $task_id ) );
			$priority         = get_the_terms( $task_id, ZENBOARDS_PLUGIN_SLUG . '_priority' ) ?: [];
			$labels           = get_the_terms( $task_id, ZENBOARDS_PLUGIN_SLUG . '_label' ) ?: [];
			$start_date       = get_post_meta( $task_id, 'start_date', true );
			$end_date         = get_post_meta( $task_id, 'end_date', true );
			$time             = get_post_meta( $task_id, 'time', true );

			$normalize_terms = function ( $terms ) {
				return array_map( function ( $term ) {
					return [
						'id'   => (int) $term->term_id,
						'name' => $term->name,
						'slug' => $term->slug,
					];
				}, $terms );
			};

			$priority_data = $normalize_terms( $priority );
			$priority_data = reset( $priority_data );
			$priority_data = $priority_data ?: null;

			$labels_data = array_map( function ( $term ) {
				return [
					'id'         => (int) $term->term_id,
					'name'       => $term->name,
					'bg_color'   => get_term_meta( $term->term_id, 'bg_color', true ) ?: '#cccccc',
					'text_color' => get_term_meta( $term->term_id, 'text_color', true ) ?: '#000000',
				];
			}, $labels );

			$comments = ( new DB( Helper::BOARD_COMMENTS_TABLE_NAME ) )
				->where( 'task_id', $task_id )
				->orderBy( 'created_at', 'DESC' )
				->get()
				->map( function ( $row ) {
					return [
						'id'      => (int) $row->id,
						'user_id' => (int) $row->user_id,
						'content' => $row->comment,
						'date'    => $row->created_at,
						'avatar'  => get_avatar_url( $row->user_id ),
						'name'    => get_the_author_meta( 'display_name', $row->user_id ),
					];
				} );

			$attachments = ( new DB( Helper::BOARD_ATTACHMENTS_TABLE_NAME ) )
				->where( 'task_id', $task_id )
				->orderBy( 'created_at', 'DESC' )
				->get()
				->map( function ( $file ) {
					return [
						'id'        => (int) $file->id,
						'file_url'  => $file->file_url,
						'file_name' => $file->file_name,
						'file_type' => $file->file_type,
						'file_size' => (int) $file->file_size,
						'date'      => $file->created_at,
					];
				} );

			$user_ids = ( new DB( Helper::BOARD_CARD_ASSIGNEES_TABLE_NAME ) )
				->where( 'card_id', $result->card_id )
				->get()
				->pluck( 'user_id' );

			$assignee_list = array_map( function ( $user_id ) {
				return [
					'id'     => (int) $user_id,
					'name'   => get_the_author_meta( 'display_name', $user_id ),
					'avatar' => get_avatar_url( $user_id, [ 'size' => 96 ] ),
				];
			}, $user_ids );

			$checklist = ( new DB( Helper::BOARD_CHECKLISTS_TABLE_NAME ) )
				->where( 'task_id', $task_id )
				->orderBy( 'sort_order', 'ASC' )
				->get()
				->map( function ( $item ) {
					return [
						'id'         => $item->id,
						'label'      => $item->label,
						'is_checked' => (bool) $item->is_checked,
						'sort_order' => (int) $item->sort_order,
					];
				} );

			$columns[ (int) $result->board_id ] = ( new DB( Helper::BOARD_COLUMN_TABLE_NAME ) )
				->where( 'board_id', (int) $result->board_id )
				->orderBy( 'sort_order', 'ASC' )
				->get()
				->toArray();

			// $comments = get_comments(['post_id' => $task_id, 'status' => 'approve']);
			// $comment_data = array_map(function ($comment) {
			//     return [
			//         'id'        => (int) $comment->comment_ID,
			//         'content'   => $comment->comment_content,
			//         'date_time' => get_comment_date('Y-m-d H:i', $comment),
			//         'author'    => $comment->comment_author,
			//         'avatar'    => get_avatar_url($comment->user_id, ['size' => 96]),
			//     ];
			// }, $comments);

			$activity_data = [];

			$column = array_filter( $columns[ (int) $result->board_id ], function ( $item ) use ( $result ) {
				return (int) $item['id'] === (int) $result->column_id;
			} );
			$column = reset( $column );

			$card_data[] = [
				'id'                   => (int) $result->card_id,
				'board_id'             => (int) $result->board_id,
				'column_id'            => (int) $result->column_id,
				'task_id'              => $task_id,
				'title'                => __( $task_title, 'zenboards' ),
				'description_rendered' => get_post_meta( $task_id, 'task_rendered', true ),
				'description'          => $task_description,
				'sort_order'           => (int) $result->sort_order,
				'date_time'            => [
					'startDate' => $start_date,
					'endDate'   => $end_date,
					'time'      => $time,
				],
				'assignee'             => $assignee_list,
				// 'comment_data'    => $comment_data,
				'comments'             => $comments,
				'activity'             => $activity_data,
				'priority'             => $priority_data,
				'labels'               => $labels_data,
				'attachments'          => $attachments,
				'checklist'            => $checklist,
				'column'               => $column,
			];
		}

		wp_send_json( $card_data );
	}
}
