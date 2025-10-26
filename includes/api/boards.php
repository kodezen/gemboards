<?php

namespace ZenBoards\API;

use PHPUnit\TextUI\Help;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Collections\BoardCollection;
use ZenBoards\Collections\CardCollection;
use ZenBoards\Entities\Board;
use ZenBoards\Entities\Card;
use ZenBoards\Entities\Column;
use ZenBoards\WpOrm\DB;
use ZenBoards\Classes\Mention\Task;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use WP_REST_Controller;
use WP_REST_Server;
use WP_REST_Request;
use WP_Error;
use ZenBoards\Utils\Helper;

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
					'permission_callback' => [ $this, 'can_view_boards' ],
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
					'permission_callback' => [ $this, 'can_view_boards' ],
					'args'                => [
						'id'           => [
							'type'        => 'integer',
							'required'    => true,
							'description' => __( 'Board ID', 'zenboards' ),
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

	public function get_items( $request ) {
		try {
			$query = new BoardCollection( [
				'per_page' => - 1,
			] );

			$items = [];
			/** @var Board $board */
			foreach ( ( $query->get_results() ?? [] ) as $board ) {
				$items[] = [
					'board_id'    => $board->get_id(),
					'project_id'  => $board->get_project_id(),
					'folder_id'   => $board->get_project_id(),
					'board_title' => $board->get_title(),
					'board_type'  => $board->get_board_type(),
					'created_at'  => [
						'date'          => $board->get_date_created_at() ? $board->get_date_created_at()->format( 'Y-m-d H:i:s.u' ) : null,
						'timezone_type' => 3,
						'timezone'      => 'UTC',
					],
					'owner_id'    => $board->get_owner_id(),
				];
			}
			$schema = $this->get_collection_schema();
			$items  = array_map( fn( $item ) => $this->cast_with_schema( $item, $schema['items'] ), $items );

			return rest_ensure_response( $items );
		} catch ( ZenboardsInvalidArgumentException $e ) {
			return new WP_Error( $e->getCode(), $e->getMessage() );
		}
	}

	public function get_item( $request ) {
		$board_id = (int) $request->get_param( 'id' );
		$board    = Helper::get_board( $board_id );
		if ( ! $board ) {
			return new WP_Error( 'not_found', __( 'Board not found', 'zenboards' ), [ 'status' => 404 ] );
		}

		/** @var Column[] $columns */
		$columns = $board->get_columns();

		$response = [
			'board_id'    => $board->get_id(),
			'project_id'  => $board->get_project_id(),
			'folder_id'   => $board->get_folder_id(),
			'board_title' => $board->get_title(),
			'board_type'  => $board->get_board_type(),
			'columns'     => [],
			'labels'      => array_map( function ( $term ) {
				return [
					'id'         => $term->term_id,
					'name'       => $term->name,
					'bg_color'   => get_term_meta( $term->term_id, 'bg_color', true ) ?: '#cccccc',
					'text_color' => get_term_meta( $term->term_id, 'text_color', true ) ?: '#000000',
				];
			}, get_terms( [
				'taxonomy'   => ZENBOARDS_PLUGIN_SLUG . '_label',
				'hide_empty' => false,
			] ) ),
		];

		$assignee_ids = [];

		if ( ! empty( $request->get_param( 'assignee_ids' ) ) ) {
			$assignee_ids = explode( ',', $request->get_param( 'assignee_ids' ) );
			$assignee_ids = array_map( 'absint', $assignee_ids );
		}

		foreach ( $columns as $column ) {
			if ( empty( $assignee_ids ) ) {
				$cards = ( new CardCollection( [
					'per_page' => - 1,
					'where'    => [
						[
							'key'   => 'column_id',
							'value' => $column->get_id(),
						],
						[
							'key'   => 'board_id',
							'value' => $board->get_id(),
						],
					]
				] ) )->get_results();
			} else {
				$cards = CardCollection::get_cards_by_assignee( $assignee_ids, [
					[
						'key'   => 'column_id',
						'value' => $column->get_id(),
					],
					[
						'key'   => 'board_id',
						'value' => $board->get_id(),
					],
				] );

				if ( in_array( 'not-assigned', $cards ) ) {
					$cards = array_merge( $cards, CardCollection::get_cards_no_assignee( $board->get_id(), $column->get_id() ) );
				}
			}

			$card_data = [];

			/** @var Card[] $cards */
			foreach ( $cards as $card ) {
				$task_id = $card->get_task_id();
				if ( empty( $task = $card->get_task() ) ) {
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

				$card_data[] = [
					'id'                   => $card->get_id(),
					'column_id'            => $card->get_column_id(),
					'board_id'             => $board_id,
					'task_id'              => $card->get_task_id(),
					'title'                => $task->post_title,
					'description_rendered' => get_post_meta( $task_id, 'task_rendered', true ),
					'description'          => $task_description,
					'sort_order'           => $card->get_sort_order(),
					'due_date' => $card->get_due_date() ? $card->get_due_date()->format( 'Y-m-d' ) : '',
					'assignee'             => $assignee_list,
					'comments'             => $comment_data,
					'activity'             => [],
					'priority'             => $priority_data,
					'labels'               => $labels_data,
					'attachments'          => $attachments,
					'checklist'            => $checklist,
				];
			}

			$response['columns'][] = [
				'id'         => $column->get_id(),
				'sort_order' => $column->get_sort_order(),
				'board_id'   => $board_id,
				'title'      => $column->get_title(),
				'cards'      => $card_data,
			];
		}

		$schema   = $this->get_item_schema();
		$response = $this->cast_with_schema( $response, $schema );

		$user_id = get_current_user_id();
		if ( $user_id ) {
			$recently_open = get_user_meta( $user_id, 'zenboards_recently_open', true );
			$recently_open = is_array( $recently_open ) ? $recently_open : [];
			$board_id      = (int) $response['board_id'];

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
							'board_type' => $response['board_type']
						]
					];
					$recently_open     = array_merge( $new_recently_open, $recently_open );
				}
			} else {
				$recently_open[] = [
					'board_id'   => $board_id,
					'board_type' => $response['board_type']
				];
			}

			update_user_meta( $user_id, 'zenboards_recently_open', $recently_open );
		}

		return rest_ensure_response( $response );
	}

	private function normalize_terms( $terms ) {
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
				'board_id'    => [
					'description' => __( 'Unique identifier for the board.', 'zenboards' ),
					'type'        => 'integer',
					'context'     => [ 'view', 'edit' ],
				],
				'project_id'  => [
					'description' => __( 'Unique identifier for the project.', 'zenboards' ),
					'type'        => 'integer',
					'context'     => [ 'view', 'edit' ],
				],
				'folder_id'   => [
					'description' => __( 'Unique identifier for the folder.', 'zenboards' ),
					'type'        => 'integer',
					'context'     => [ 'view', 'edit' ],
				],
				'board_title' => [
					'description' => __( 'The title of the board.', 'zenboards' ),
					'type'        => 'string',
					'context'     => [ 'view', 'edit' ],
				],
				'board_type'  => [
					'description' => __( 'The type of the board.', 'zenboards' ),
					'type'        => 'string',
					'context'     => [ 'view', 'edit' ],
				],
				'board_slug'  => [
					'description' => __( 'The slug of the board.', 'zenboards' ),
					'type'        => 'string',
					'context'     => [ 'view', 'edit' ],
				],
				'columns'     => [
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
									'required'   => [ 'id', 'title', 'date_time', 'assignee' ],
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
										'assignee'             => [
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
												]
											]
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
												]
											]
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
												]
											]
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
												]
											]
										]
									],
								],
							],
						],
					],
				],
				'labels'      => [
					'type'  => 'array',
					'items' => [
						'type'       => 'object',
						'properties' => [
							'id'         => [ 'type' => 'integer' ],
							'bg_color'   => [ 'type' => 'string' ],
							'text_color' => [ 'type' => 'string' ],
							'name'       => [ 'type' => 'string' ],
						]
					]
				]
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
					'board_id'    => [
						'type'        => 'integer',
						'description' => __( 'Board ID', 'zenboards' ),
					],
					'project_id'  => [
						'description' => __( 'Unique identifier for the project.', 'zenboards' ),
						'type'        => 'integer',
						'context'     => [ 'view', 'edit' ],
					],
					'folder_id'   => [
						'description' => __( 'Unique identifier for the folder.', 'zenboards' ),
						'type'        => 'integer',
						'context'     => [ 'view', 'edit' ],
					],
					'board_title' => [
						'type'        => 'string',
						'description' => __( 'Board title', 'zenboards' ),
					],
					'board_type'  => [
						'type'        => 'string',
						'description' => __( 'Board type', 'zenboards' ),
					],
					'created_at'  => [
						'type'       => 'object',
						'properties' => [
							'date'          => [
								'type'        => 'string',
								'format'      => 'date-time',
								'description' => __( 'Creation datetime', 'zenboards' ),
							],
							'timezone_type' => [
								'type'        => 'integer',
								'description' => __( 'Timezone type', 'zenboards' ),
							],
							'timezone'      => [
								'type'        => 'string',
								'description' => __( 'Timezone name', 'zenboards' ),
							],
						],
					],
					'owner_id'    => [
						'type'        => 'integer',
						'description' => __( 'Owner user ID', 'zenboards' ),
					],
				],
			],
		];
	}

	public function can_view_boards( $request ): bool {
		return is_user_logged_in();
		// return current_user_can('administration') ?: new WP_Error(
		//     'zenboards_forbidden',
		//     __('You are not allowed to view boards.', 'zenboards'),
		//     ['status' => 403]
		// );
	}

	protected function cast_with_schema( $data, $schema ) {
		if ( ! isset( $schema['type'] ) ) {
			return $data;
		}

		// Convert Collection to array before processing
		if ( $data instanceof \ZenBoards\WpOrm\Collection ) {
			$data = $data->toArray();
		}

		switch ( $schema['type'] ) {
			case 'object':
				$result = [];
				$props  = $schema['properties'] ?? [];
				foreach ( $props as $key => $subschema ) {
					if ( isset( $data[ $key ] ) ) {
						$result[ $key ] = $this->cast_with_schema( $data[ $key ], $subschema );
					}
				}

				return $result;

			case 'array':
				$items_schema = $schema['items'] ?? [];

				return array_map( fn( $item ) => $this->cast_with_schema( $item, $items_schema ), $data );

			case 'integer':
				return (int) $data;

			case 'string':
				return is_array( $data ) ? '' : (string) $data;

			default:
				return $data;
		}
	}
}
