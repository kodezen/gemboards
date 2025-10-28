<?php

namespace ZenBoards\API;

use WP_Error;
use WP_REST_Controller;
use WP_REST_Request;
use WP_REST_Response;
use WP_REST_Server;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Collections\CardCollection;
use ZenBoards\Entities\Card;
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
			'/' . $this->rest_base,
			[
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'get_items' ],
					'permission_callback' => [ $this, 'can_view_cards' ],
					'args'                => [
						'per_page' => [
							'type'        => 'integer',
							'description' => 'Number of items to return per page.',
							'default'     => 10,
						],
						'page'     => [
							'type'        => 'integer',
							'description' => 'Current page of the collection.',
							'default'     => 1,
						]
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
					'permission_callback' => [ $this, 'can_view_cards' ],
					'schema'              => [ $this, 'get_item_schema' ],
				],
			]
		);
	}

	public function get_collection_schema(): array {
		return [
			'$schema'    => 'http://json-schema.org/draft-04/schema#',
			'type'       => 'object',
			'properties' => [
				'pagination' => [
					'type'        => 'object',
					'description' => __( 'Pagination data.', 'zenboards' ),
					'properties'  => [
						'per_page'     => [
							'type'        => 'integer',
							'description' => __( 'Number of items to return per page.', 'zenboards' ),
							'context'     => [ 'view', 'edit' ],
						],
						'current_page' => [
							'type'        => 'integer',
							'description' => __( 'Current page', 'zenboards' ),
							'context'     => [ 'view', 'edit' ],
						],
						'totals'       => [
							'type'        => 'integer',
							'description' => __( 'Total items count', 'zenboards' ),
							'context'     => [ 'view', 'edit' ],
						],
					]
				],
				'data'       => [
					'type'        => 'array',
					'description' => __( 'List of cards.', 'zenboards' ),
					'items'       => [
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
						],
					]
				]
			],
		];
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

	public function can_view_cards( $request ): bool {
		return is_user_logged_in();
		// return current_user_can('administration') ?: new WP_Error(
		//     'zenboards_forbidden',
		//     __('You are not allowed to view boards.', 'zenboards'),
		//     ['status' => 403]
		// );
	}

	/**
	 * @param WP_REST_Request $request Full details about the request.
	 *
	 * @return WP_REST_Response|WP_Error Response object on success, or WP_Error object on failure.
	 */
	public function get_items( $request ) {
		$args = [
			'per_page' => $request->get_param( 'per_page' ),
			'page'     => $request->get_param( 'page' ),
		];

		try {
			$total_cards_count = ( new CardCollection( [
				'count' => true,
			] ) )->get_results();

			$card_query = ( new CardCollection( $args ) );
			$cards      = $card_query->get_results();
		} catch ( ZenboardsInvalidArgumentException $e ) {
			return $e->toWpError();
		}

		$card_data = [];
		/** @var Card[] $cards */
		foreach ( $cards as $card ) {
			$task_id = $card->get_task_id();
			if ( ! ( $task = $card->get_task() ) ) {
				continue;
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


			$assignee_list = array_map( function ( $assignee ) {
				return [
					'id'     => $assignee->get_user_id(),
					'name'   => get_the_author_meta( 'display_name', $assignee->get_user_id() ),
					'avatar' => get_avatar_url( $assignee->get_user_id(), [ 'size' => 96 ] ),
				];
			}, $card->get_assignees() );


			$card_data[] = [
				'id'           => $card->get_id(),
				'task_id'      => $card->get_task_id(),
				'board_id'     => $card->get_board_id(),
				'column_id'    => $card->get_column_id(),
				'sprint_id'    => $card->get_sprint_id(),
				'title'        => $task->post_title,
				'description'  => $task_description,
				'sort_order'   => $card->get_sort_order(),
				'due_date'     => $card->get_due_date() ? $card->get_due_date()->format( 'Y-m-d' ) : '',
				'is_completed' => $card->is_completed(),
				'archived'     => $card->is_archived(),
				'updated_at'   => $card->get_date_updated() ? $card->get_date_updated()->format( 'Y-m-d' ) : '',
				'assignee'     => $assignee_list,
				'priority'     => $priority_data,
				'labels'       => $labels_data,
			];
		}

		return rest_ensure_response( [
			'pagination' => [
				'current_page' => $request->get_param( 'page' ),
				'per_page'     => $request->get_param( 'per_page' ),
				'totals'       => reset( $total_cards_count )
			],
			'data'       => $card_data
		] );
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

		$checklist = array_map( function ( $checklist ) {
			return [
				'id'         => $checklist->get_id(),
				'label'      => $checklist->get_label(),
				'is_checked' => $checklist->is_checked(),
				'sort_order' => $checklist->get_sort_order(),
			];
		}, $card->get_checklists() );

		$comments     = get_comments( [ 'post_id' => $task_id, 'status' => 'approve' ] );
		$comment_data = array_map( function ( $comment ) {
			return [
				'id'        => (int) $comment->comment_ID,
				'content'   => $comment->comment_content,
				'date_time' => get_comment_date( 'Y-m-d H:i', $comment ),
				'author'    => $comment->comment_author,
				'avatar'    => get_avatar_url( $comment->user_id, [ 'size' => 96 ] ),
			];
		}, $comments );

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
			'activity'             => [],
			'priority'             => $priority_data,
			'labels'               => $labels_data,
			'attachments'          => $attachments,
			'checklist'            => $checklist,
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
