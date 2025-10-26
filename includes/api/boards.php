<?php

namespace ZenBoards\API;

use PHPUnit\TextUI\Help;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Collections\BoardCollection;
use ZenBoards\Entities\Board;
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
		global $wpdb;
		$board_id = (int) $request->get_param( 'id' );

		$board = ( new DB( Helper::BOARDS_TABLE_NAME ) )
			->where( 'id', $board_id )
			->first();

		if ( ! $board ) {
			return new \WP_Error( 'not_found', __( 'Board not found', 'zenboards' ), [ 'status' => 404 ] );
		}

		$columns = ( new DB( Helper::BOARD_COLUMN_TABLE_NAME ) )
			->where( 'board_id', $board_id )
			->orderBy( 'sort_order', 'ASC' )
			->get();

		$response = [
			'board_id'    => $board->id,
			'project_id'  => $board->project_id,
			'folder_id'   => $board->folder_id,
			'board_title' => $board->title,
			'board_type'  => $board->board_type ?? 'default',
			'board_slug'  => $board->slug ?? '',
			'columns'     => [],
			'labels'      => array_map( function ( $term ) {
				return [
					'id'         => (int) $term->term_id,
					'name'       => $term->name,
					'bg_color'   => get_term_meta( $term->term_id, 'bg_color', true ) ?: '#cccccc',
					'text_color' => get_term_meta( $term->term_id, 'text_color', true ) ?: '#000000',
				];
			}, get_terms( [
				'taxonomy'   => ZENBOARDS_PLUGIN_SLUG . '_label',
				'hide_empty' => false,
			] ) ),
		];

		foreach ( $columns as $column ) {
			// $cards = (new DB(Helper::BOARD_CARD_TABLE_NAME))
			//     ->where('column_id', $column->id)
			//     ->orderBy('sort_order', 'ASC')
			//     ->get();
			$table          = $wpdb->prefix . Helper::BOARD_CARD_TABLE_NAME;
			$assignee_table = $wpdb->prefix . Helper::CARD_ASSIGNEES_TABLE_NAME;
			$assignee_ids   = explode( ',', (string) $request->get_param( 'assignee_ids' ) );
			$where          = '';
			// var_dump($assignee_ids[0]);
			if ( ! empty( $assignee_ids[0] ) ) {
				$acs_args        = array_filter( array_map( 'absint', $assignee_ids ) );
				$acs_placeholder = implode( ',', array_fill( 0, count( $acs_args ), '%d' ) );
				$where           .= ' (';
				$where           .= empty( $acs_args ) ? '' : $wpdb->prepare( "EXISTS(
                            SELECT 1
                            FROM {$assignee_table} ac1
                            WHERE ac1.card_id = c.id AND
                            ac1.user_id IN ({$acs_placeholder})
                        )", ...$acs_args );
				if ( in_array( 'not-assigned', $assignee_ids ) ) {
					$where .= ( empty( $acs_args ) ? '' : ' OR' ) . " NOT EXISTS(
                        SELECT 1
                        FROM {$assignee_table} ac
                        WHERE ac.card_id = c.id
                    )";
				}

				$where .= ') ';
			}
			$where = empty( $where ) ? '' : " AND {$where}";
			// var_dump($where);
			$cards     = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT c.*,(
                        SELECT GROUP_CONCAT(ac.user_id) 
                        FROM {$assignee_table} ac
                        WHERE ac.card_id = c.id
                    ) as assignee_ids
                     FROM {$table} c 
                     WHERE c.column_id = %d {$where}
                     ORDER BY c.sort_order ASC",
					$column->id
				)
			);
			$card_data = [];

			foreach ( $cards as $card ) {

				// $assignee_ids    = $request->get_param('assignee_ids');
				// $status_filter   = $request->get_param('status');
				// $search_filter   = $request->get_param('search');
				// $stage_filter    = $request->get_param('stage');
				$user_ids = json_decode( '[' . $card->assignee_ids . ']', true );
				$task_id  = (int) $card->task_id;
				if ( empty( $task = get_post( $task_id ) ) ) {
					continue;
				}

				$task_title       = $task->post_title;
				$task_description = apply_filters( 'the_content', $task->post_content );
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

				$card_data[] = [
					'id'                   => (int) $card->id,
					'column_id'            => (int) $column->id,
					'board_id'             => (int) $board_id,
					'task_id'              => $task_id,
					'title'                => __( $task_title, 'zenboards' ),
					'description_rendered' => get_post_meta( $task_id, 'task_rendered', true ),
					'description'          => $task_description,
					'sort_order'           => (int) $card->sort_order,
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
				];
			}

			$response['columns'][] = [
				'id'         => (int) $column->id,
				'sort_order' => (int) $column->sort_order,
				'board_id'   => (int) $board_id,
				'title'      => __( $column->title, 'zenboards' ),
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
				$has_item = array_search( $board_id, array_column( $recently_open, 'board_id' ) );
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

	public function get_item_schema() {
		return Helper::config( 'api_schemas.board' );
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
