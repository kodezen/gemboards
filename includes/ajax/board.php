<?php

namespace GemBoards\Ajax;

use GemBoards\Classes\AbstractAjaxHandler;
use GemBoards\Classes\Exception\GemboardsException;
use GemBoards\Classes\Exception\GemboardsInvalidArgumentException;
use GemBoards\Collections\BoardCollection;
use GemBoards\Entities\Card;
use GemBoards\Entities\Column;
use GemBoards\Entities\FavouriteBoard;
use GemBoards\Utils\Helper;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Board extends AbstractAjaxHandler {

	public function __construct() {
		$this->actions = [
			'create_board'                    => [
				'callback'   => [ $this, 'create_board' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'board_title'      => 'string',
					'board_type'       => 'string',
					'owner_id'         => 'integer',
					'project_id'       => 'integer',
					'folder_id'        => 'integer',
					'board_icon_color' => 'string',
					'is_private'       => 'boolean',
				],
			],
			'update_board'                    => [
				'callback'   => [ $this, 'update_board' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'id'                  => 'integer',
					'board_title'         => 'string',
					'board_type'          => 'string',
					'owner_id'            => 'integer',
					'project_id'          => 'integer',
					'folder_id'           => 'integer',
					'completed_column_id' => 'integer',
					'board_icon_color'    => 'string',
					'is_private'          => 'boolean',
				],
			],
			'get_board'                       => [
				'callback'   => [ $this, 'get_board' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'id' => 'integer',
				],
			],
			'get_boards'                      => [
				'callback'   => [ $this, 'get_boards' ],
				'permission' => 'manage_boards',
			],
			'close_board'                     => [
				'callback'   => [ $this, 'close_board' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'id' => 'integer',
				],
			],
			'delete_board'                    => [
				'callback'   => [ $this, 'delete_board' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'id' => 'integer',
				],
			],
			'add_board_to_favourite'          => [
				'callback' => [ $this, 'add_board_to_favourite' ],
				'fields'   => [
					'board_id'   => 'integer',
					'sort_order' => 'integer',
				],
			],
			'update_favourite_boards_sorting' => [
				'callback' => [ $this, 'update_favourite_boards_sorting' ],
				'fields'   => [
					'favourites' => [
						[
							'favourite_id' => 'integer',
							'sort_order'   => 'integer',
						],
					],
				],
			],
			'remove_board_from_favourite'     => [
				'callback' => [ $this, 'remove_board_from_favourite' ],
				'fields'   => [
					'favourite_id' => 'integer',
				],
			],
		];
	}

	public function create_board( array $payload ) {
		if ( empty( $payload['board_title'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Board title is required', 'gemboards' ),
			] );
		}

		if ( empty( $payload['project_id'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Project id is required', 'gemboards' ),
			] );
		}

		$title      = $payload['board_title'];
		$board_type = $payload['board_type'] ?? 'kanban';
		$owner_id   = $payload['owner_id'] ?? get_current_user_id();

		$project_id = $payload['project_id'];
		$project    = Helper::get_project( $project_id );
		if ( ! $project ) {
			wp_send_json_error( [
				'message' => __( 'Project not found', 'gemboards' ),
			] );
		}

		$folder_id = $payload['folder_id'] ?? null;
		if ( $folder_id ) {
			$folder = Helper::get_folder( $folder_id );
			if ( ! $folder ) {
				wp_send_json_error( [
					'message' => __( 'Folder not found', 'gemboards' ),
				] );
			}
		}

		$icon_color = $payload['board_icon_color'] ?? '';
		$is_private = $payload['is_private'] ?? false;

		$board = new \GemBoards\Entities\Board();
		$board->set_title( $title );
		$board->set_board_type( $board_type );
		$board->set_owner_id( $owner_id );
		$board->set_project_id( $project_id );
		$board->set_folder_id( $folder_id );
		$board->set_icon_color( $icon_color );
		$board->set_is_private( $is_private );
		$result = $board->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		$columns = [
			[
				'title'      => 'To Do',
				'color'      => '#141A24',
				'sort_order' => 1,
			],
			[
				'title'      => 'In Progress',
				'color'      => '#EA580C',
				'sort_order' => 2,
			],
			[
				'title'      => 'Done',
				'color'      => '#22A06B',
				'sort_order' => 3,
			],
		];
		foreach ( $columns as $column_data ) {
			$column = new Column();
			$column->set_board_id( $board->get_id() );
			$column->set_title( $column_data['title'] );
			$column->set_slug( sanitize_title( $column_data['title'] ) );
			$column->set_color( $column_data['color'] );
			$column->set_sort_order( $column_data['sort_order'] );
			$column->save();
		}

		$done_column_id = 0;
		foreach ( $board->get_columns() as $column ) {
			if ( 'done' === $column->get_slug() ) {
				$done_column_id = $column->get_id();
				break;
			}
		}

		if ( $done_column_id ) {
			$board->set_completed_column_id( $done_column_id );
			$board->save();
		}

		wp_send_json_success( $this->get_board_array( $board ) );
	}

	public function update_board( array $payload ) {
		if ( empty( $payload['id'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Board ID is required.', 'gemboards' ),
			] );
		}

		if ( empty( $payload['board_title'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Board Title is required.', 'gemboards' ),
			] );
		}

		$id             = $payload['id'];
		$title          = $payload['board_title'];
		$board_type     = $payload['board_type'] ?? null;
		$owner_id       = $payload['owner_id'] ?? 0;
		$project_id     = $payload['project_id'] ?? 0;
		$folder_id      = $payload['folder_id'] ?? null;
		$icon_color     = $payload['board_icon_color'] ?? '';
		$is_private     = $payload['is_private'] ?? false;
		$done_column_id = ! empty( $payload['completed_column_id'] ) ? absint( $payload['completed_column_id'] ) : 0;

		if ( $project_id ) {
			$project = Helper::get_project( $project_id );
			if ( ! $project ) {
				wp_send_json_error( [
					'message' => __( 'Invalid project.', 'gemboards' ),
				] );
			}
		}

		if ( $done_column_id ) {
			$column = Helper::get_column( $done_column_id );
			if ( ! $column ) {
				wp_send_json_error( [
					'message' => __( 'Column does not exist.', 'gemboards' ),
				] );
			}
		}

		if ( $folder_id ) {
			$folder = Helper::get_folder( $folder_id );
			if ( ! $folder ) {
				wp_send_json_error( [
					'message' => __( 'Invalid folder.', 'gemboards' ),
				] );
			}
		}

		$board = Helper::get_board( $id );
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid board id', 'gemboards' ),
			] );
		}

		$board->set_title( $title );

		if ( $board_type ) {
			$board->set_board_type( $board_type );
		}

		if ( $owner_id ) {
			$board->set_owner_id( $owner_id );
		}

		if ( $project_id ) {
			$board->set_project_id( $project_id );
		}

		if ( $folder_id ) {
			$board->set_folder_id( $folder_id );
		}

		if ( ! empty( $icon_color ) ) {
			$board->set_icon_color( $icon_color );
		}

		if ( $is_private ) {
			$board->set_is_private( $is_private );
		}

		if ( $done_column_id ) {
			$board->set_completed_column_id( $done_column_id );
		}

		$result = $board->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		if ( $board->get_completed_column_id() ) {
			global $wpdb;
			// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- Clearing cach via entity class's `clear_cache` method.
			$wpdb->query(
				$wpdb->prepare(
					"UPDATE {$wpdb->prefix}gemboards_cards
					SET
						is_completed = 1
					WHERE
						column_id = %d
						AND is_completed = 1 AND archived = 0", $board->get_completed_column_id()
				)
			); // phpcs:enable
			( new Card() )->clear_cache();
		}

		wp_send_json_success( $this->get_board_array( $board ) );
	}

	public function get_board( $request ) {
		$id = $request['id'] ?? 0;

		if ( empty( $id ) ) {
			wp_send_json_error( [
				'message' => __( 'Board ID is required.', 'gemboards' ),
			] );
		}

		$board = Helper::get_board( $id );
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid board id', 'gemboards' ),
			] );
		}

		wp_send_json_success( $this->get_board_array( $board ) );
	}

	public function get_boards() {
		try {
			$boards = new BoardCollection( [
				'per_page' => - 1,
			] );
			$boards = array_map( fn( $board ) => $this->get_board_array( $board ), $boards->get_results() );
			wp_send_json_success( $boards );
		} catch ( GemboardsInvalidArgumentException $e ) {
			wp_send_json_error( [
				'message' => $e->get_wp_error()->get_error_message(),
			] );
		}
	}

	public function close_board( $request ) {
		$id = $request['id'] ?? 0;

		if ( empty( $id ) ) {
			wp_send_json_error( [
				'message' => 'Board ID is required.',
			] );
		}

		$board = Helper::get_board( $id );
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid board id', 'gemboards' ),
			] );
		}

		$board->set_board_status( 'closed' );
		$result = $board->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		wp_send_json_success( [ 'message' => __( 'Board closed successfully.', 'gemboards' ) ] );
	}

	public function delete_board( $request ) {
		$id = $request['id'] ?? 0;

		if ( empty( $id ) ) {
			wp_send_json_error( [
				'message' => 'Board ID is required.',
			] );
		}

		$board = Helper::get_board( $id );
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid board id', 'gemboards' ),
			] );
		}
		try {
			$board->delete();
			wp_send_json_success( [ 'message' => 'Board deleted successfully.' ] );
		} catch ( GemboardsException $e ) {
			wp_send_json_error( [ 'message' => $e->get_wp_error()->get_error_message() ] );
		}
	}

	public function add_board_to_favourite( array $payload ) {
		if ( empty( $payload['board_id'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Board ID is required.', 'gemboards' ),
			] );
		}
		$board_id = $payload['board_id'];
		$board    = Helper::get_board($board_id);
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid board id', 'gemboards' ),
			] );
		}
		$sort_order = $payload['sort_order'] ?? 1;

		$favourite_board = new FavouriteBoard();
		$favourite_board->set_board_id($board_id);
		$favourite_board->set_user_id(get_current_user_id());
		$favourite_board->set_sort_order($sort_order);
		$favourite_board->save();

		wp_send_json_success([
			'favourite_id' => $favourite_board->get_id(),
		]);
	}

	public function update_favourite_boards_sorting( array $payload ) {
		$favourites = $payload['favourites'] ?? [];
		if ( empty( $favourites ) ) {
			wp_send_json_error([
				'message' => __('Favourite items are required.', 'gemboards'),
			]);
		}

		$favourite_objects = [];
		foreach ( $favourites as $favourite ) {
			if ( empty($favourite['favourite_id']) ) {
				wp_send_json_error([
					'message' => __('Favourite ID is required.', 'gemboards'),
				]);
			}

			if ( empty($favourite['sort_order']) ) {
				wp_send_json_error([
					'message' => __('Sort order is required.', 'gemboards'),
				]);
			}

			$favourite_obj = Helper::get_favourite_board($favourite['favourite_id']);
			if ( ! $favourite_obj ) {
				wp_send_json_error([
					'message' => __('Invalid favourite id', 'gemboards'),
				]);
			}
			$favourite_obj->set_sort_order($favourite['sort_order']);
			$favourite_objects[] = $favourite_obj;
		}

		foreach ( $favourite_objects as $favourite ) {
			$favourite->save();
		}

		wp_send_json_success();
	}

	public function remove_board_from_favourite( array $payload ) {
		if ( empty($payload['favourite_id']) ) {
			wp_send_json_error([
				'message' => __('Favourite ID is required.', 'gemboards'),
			]);
		}

		$favourite_id    = $payload['favourite_id'];
		$favourite_board = Helper::get_favourite_board($favourite_id);
		if ( ! $favourite_board ) {
			wp_send_json_error([
				'message' => __('Invalid favourite id', 'gemboards'),
			]);
		}

		try {
			$favourite_board->delete();
			wp_send_json_success();
		} catch ( GemboardsException $e ) {
			Helper::error_log($e->getMessage());
			wp_send_json_error([
				'message' => __('Error removing favourite board', 'gemboards'),
			]);
		}
	}

	private function get_board_array( \GemBoards\Entities\Board $board ): array {
		return array_merge( $board->get_data(), [
			'id'                  => $board->get_id(),
			'completed_column_id' => $board->get_completed_column_id(),
			'created_at'          => $board->get_date_created_at() ? $board->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
			'updated_at'          => $board->get_date_updated_at() ? $board->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
		] );
	}
}
