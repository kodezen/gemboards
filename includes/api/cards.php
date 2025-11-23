<?php

namespace ZenBoards\API;

use WP_Error;
use WP_REST_Controller;
use WP_REST_Request;
use WP_REST_Response;
use WP_REST_Server;
use ZenBoards\Collections\RoleCollection;
use ZenBoards\Utils\Helper;

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

class Cards extends WP_REST_Controller {

	public static function init() {
		$self            = new self();
		$self->namespace = 'zenboards/v1';
		$self->rest_base = 'cards';
		add_action( 'rest_api_init', [ $self, 'register_routes' ] );
	}

	public function register_routes() {
		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/(?P<id>\d+)',
			[
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'get_item' ],
					'permission_callback' => [ $this, 'can_view_card' ],
					'schema'              => [ $this, 'get_item_schema' ],
				],
			]
		);
	}

	public function get_item_schema(): array {
		return [
			'$schema'    => 'http://json-schema.org/draft-04/schema#',
			'type'       => 'object',
			'properties' => [
				'id'           => [
					'type'        => 'integer',
					'description' => __( 'Card ID', 'zenboards' ),
				],
				'task_id'      => [
					'type'        => 'integer',
					'description' => __( 'Task ID', 'zenboards' ),
				],
				'board_id'     => [
					'description' => __( 'Board ID', 'zenboards' ),
					'type'        => 'integer',
					'context'     => [ 'view', 'edit' ],
				],
				'column_id'    => [
					'description' => __( 'Column ID', 'zenboards' ),
					'type'        => 'integer',
					'context'     => [ 'view', 'edit' ],
				],
				'sprint_id'    => [
					'description' => __( 'Sprint ID', 'zenboards' ),
					'type'        => 'integer',
					'context'     => [ 'view', 'edit' ],
				],
				'title'        => [
					'type'        => 'string',
					'description' => __( 'Board title', 'zenboards' ),
				],
				'description'  => [
					'type'        => 'string',
					'description' => __( 'Board description', 'zenboards' ),
				],
				'sort_order'   => [
					'type'        => 'integer',
					'description' => __( 'Sort Order', 'zenboards' ),
				],
				'is_completed' => [
					'type'        => 'boolean',
					'description' => __( 'Is Card Completed.', 'zenboards' ),
				],
				'archived'     => [
					'type'        => 'boolean',
					'description' => __( 'Is Archived?', 'zenboards' ),
				],
				'due_date'     => [
					'type'        => 'string',
					'description' => __( 'Due Date', 'zenboards' ),
				],
				'updated_at'   => [
					'type'        => 'string',
					'format'      => 'date-time',
					'description' => __( 'Update datetime', 'zenboards' ),
				],
				'assignee'     => [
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
				'priority'     => [
					'type'  => 'array',
					'items' => [
						'type'       => 'object',
						'properties' => [
							'id'   => [ 'type' => 'integer' ],
							'name' => [ 'type' => 'string' ],
							'slug' => [ 'type' => 'string' ],
						]
					]
				],
				'labels'       => [
					'type'  => 'array',
					'items' => [
						'type'       => 'object',
						'properties' => [
							'id'         => [ 'type' => 'integer' ],
							'name'       => [ 'type' => 'string' ],
							'bg_color'   => [ 'type' => 'string' ],
							'text_color' => [ 'type' => 'string' ],
						]
					]
				],
				'comments'     => [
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
				'activity'     => [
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
				'attachments'  => [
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
						]
					]
				],
				'checklist'    => [
					'type'  => 'array',
					'items' => [
						'type'       => 'object',
						'properties' => [
							'id'         => [ 'type' => 'integer' ],
							'label'      => [ 'type' => 'string' ],
							'is_checked' => [ 'type' => 'boolean' ],
							'sort_order' => [ 'type' => 'integer' ],
						]
					]
				]
			],
		];
	}

	public function can_view_card( WP_REST_Request $request ): bool {
		$user_id = get_current_user_id();
		if ( ! $user_id ) {
			return false;
		}

		$card_id     = $request->get_param( 'id' );
		$cache_key   = "role_by_user_{$user_id}_card_$card_id";
		$cache_group = 'zenboards_roles';

		$has_cache = wp_cache_get( $cache_key, $cache_group );
		if ( $has_cache ) {
			return (bool) $has_cache;
		}

		global $wpdb;
		$result = $wpdb->get_var(
			$wpdb->prepare(
				"SELECT
							card.id as card_id
						FROM
							{$wpdb->prefix}zenboards_cards card
							INNER JOIN {$wpdb->prefix}zenboards_boards board ON board.id = card.board_id
							INNER JOIN {$wpdb->prefix}zenboards_roles role ON role.object_id = board.project_id
							AND role.object_type = 'project'
							AND role.user_id = %d
						WHERE
							card.id = %d", $user_id, $card_id
			)
		);
		wp_cache_set( $cache_key, $result, $cache_group );

		return (bool) $result;
	}

	/**
	 * Retrieves one item from the collection.
	 *
	 * @param WP_REST_Request $request Full details about the request.
	 *
	 * @return WP_REST_Response|WP_Error Response object on success, or WP_Error object on failure.
	 */
	public function get_item( $request ) {
		$id = $request->get_param( 'id' );
		if ( ! $id ) {
			return new WP_Error(
				'zenboards_invalid_id',
				__( 'Invalid Card ID.', 'zenboards' ),
				[ 'status' => 400 ]
			);
		}

		$card = Helper::get_card( $id );
		if ( ! $card ) {
			return new WP_Error(
				'zenboards_invalid_id',
				__( 'Invalid Card ID.', 'zenboards' ),
			);
		}

		$task_id = $card->get_task_id();
		if ( ! ( $task = $card->get_task() ) ) {
			return new WP_Error( 'zenboards_task_deleted', __( 'Task not found.', 'zenboards' ), [ 'status' => 404 ] );
		}

		$task_description = apply_filters( 'the_content', $task->post_content );
		$priority         = get_the_terms( $task_id, ZENBOARDS_PLUGIN_SLUG . '_priority' ) ?: [];
		$labels           = get_the_terms( $task_id, ZENBOARDS_PLUGIN_SLUG . '_label' ) ?: [];

		$priority_data = $this->normalize_terms( $priority );

		$labels_data = array_map( function ( $term ) {
			return [
				'id'         => (int) $term->term_id,
				'name'       => $term->name,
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
				'task_id' => $checklist_group->get_task_id(),
				'label'   => $checklist_group->get_label(),
				'items'   => array_map( fn( $checklist ) => array_merge( $checklist->get_data(), [
					'id'         => $checklist->get_id(),
					'created_at' => ! empty( $checklist->get_date_created_at() ) ? $checklist->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
					'updated_at' => ! empty( $checklist->get_date_updated_at() ) ? $checklist->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
				] ), $checklist_group->get_checklists() )
			];
		}, $card->get_checklist_groups() );

		$comments     = get_comments( [ 'post_id' => $task_id, 'type' => 'task_comment', 'status' => 'approve' ] );
		$comment_data = array_map( function ( $comment ) {
			return [
				'id'        => (int) $comment->comment_ID,
				'content'   => $comment->comment_content,
				'date_time' => get_comment_date( 'Y-m-d H:i', $comment ),
				'author'    => $comment->comment_author,
				'avatar'    => get_avatar_url( $comment->user_id, [ 'size' => 96 ] ),
			];
		}, $comments );

		$activity_data = array_map( function ( $comment ) {
			return [
				'id'        => (int) $comment->comment_ID,
				'content'   => $comment->comment_content,
				'date_time' => get_comment_date( 'Y-m-d H:i', $comment ),
				'author'    => $comment->comment_author,
				'avatar'    => get_avatar_url( $comment->user_id, [ 'size' => 96 ] ),
			];
		}, get_comments( [ 'post_id' => $task_id, 'type' => 'activity', 'status' => 'approve' ] ) );

		return rest_ensure_response( [
			'id'                   => $card->get_id(),
			'column_id'            => $card->get_column_id(),
			'board_id'             => $card->get_board_id(),
			'task_id'              => $card->get_task_id(),
			'title'                => $task->post_title,
			'description_rendered' => get_post_meta( $task_id, 'task_rendered', true ),
			'description'          => $task_description,
			'sort_order'           => $card->get_sort_order(),
			'due_date'             => $card->get_due_date() ? $card->get_due_date()->format( 'Y-m-d' ) : null,
			'assignee'             => $assignee_list,
			'comments'             => $comment_data,
			'activity'             => $activity_data,
			'priority'             => $priority_data,
			'labels'               => $labels_data,
			'attachments'          => $attachments,
			'checklists'           => $checklist_groups,
		] );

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
}
