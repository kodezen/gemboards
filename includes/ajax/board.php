<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\Classes\Exception\ZenboardsException;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Collections\BoardCollection;
use ZenBoards\Entities\Card;
use ZenBoards\Entities\Column;
use ZenBoards\Utils\Helper;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Board extends AbstractAjaxHandler {
	public function __construct() {
		$this->actions = [
			'create_board' => [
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
			'update_board' => [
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
			'get_board'    => [
				'callback'   => [ $this, 'get_board' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'id' => 'integer',
				],
			],
			'get_boards'   => [
				'callback'   => [ $this, 'get_boards' ],
				'permission' => 'manage_boards',
			],
			'close_board'  => [
				'callback'   => [ $this, 'close_board' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'id' => 'integer',
				],
			],
			'delete_board' => [
				'callback'   => [ $this, 'delete_board' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'id' => 'integer',
				],
			],
		];
	}

	public function create_board( array $payload ) {
		if ( ! isset( $payload['board_title'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Board title is required', 'zenboards' ),
			] );
		}

		if ( ! isset( $payload['project_id'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Project id is required', 'zenboards' ),
			] );
		}

		$title      = $payload['board_title'];
		$board_type = $payload['board_type'] ?? 'kanban';
		$owner_id   = $payload['owner_id'] ?? get_current_user_id();

		$project_id = $payload['project_id'];
		$project    = Helper::get_project( $project_id );
		if ( ! $project ) {
			wp_send_json_error( [
				'message' => __( 'Project not found', 'zenboards' ),
			] );
		}

		$folder_id = $payload['folder_id'] ?? null;
		if ( $folder_id ) {
			$folder = Helper::get_folder( $folder_id );
			if ( ! $folder ) {
				wp_send_json_error( [
					'message' => __( 'Folder not found', 'zenboards' ),
				] );
			}
		}

		$icon_color = $payload['board_icon_color'] ?? '';
		$is_private = $payload['is_private'] ?? false;

		$board = new \ZenBoards\Entities\Board();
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
			]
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
		if ( ! isset( $payload['id'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Board ID is required.', 'zenboards' ),
			] );
		}

		if ( ! isset( $payload['board_title'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Board Title is required.', 'zenboards' ),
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
		$done_column_id = isset( $payload['completed_column_id'] ) ? absint( $payload['completed_column_id'] ) : 0;

		if ( $project_id ) {
			$project = Helper::get_project( $project_id );
			if ( ! $project ) {
				wp_send_json_error( [
					'message' => __( 'Invalid project.', 'zenboards' ),
				] );
			}
		}

		if ( $done_column_id ) {
			$column = Helper::get_column( $done_column_id );
			if ( ! $column ) {
				wp_send_json_error( [
					'message' => __( 'Column does not exist.', 'zenboards' ),
				] );
			}
		}

		if ( $folder_id ) {
			$folder = Helper::get_folder( $folder_id );
			if ( ! $folder ) {
				wp_send_json_error( [
					'message' => __( 'Invalid folder.', 'zenboards' ),
				] );
			}
		}

		$board = Helper::get_board( $id );
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid board id', 'zenboards' ),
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
			// update completed cards
			$wpdb->query(
				$wpdb->prepare(
					"UPDATE {$wpdb->prefix}zenboards_cards
					SET
						is_completed = 1
					WHERE
						column_id = %d
						AND is_completed = 1 AND archived = 0", $board->get_completed_column_id()
				)
			);
			( new Card() )->clear_cache();
		}

		wp_send_json_success( $this->get_board_array( $board ) );
	}

	public function get_board( $request ) {
		$id = $request['id'] ?? 0;

		if ( empty( $id ) ) {
			wp_send_json_error( [
				'message' => __( 'Board ID is required.', 'zenboards' ),
			] );
		}

		$board = Helper::get_board( $id );
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid board id', 'zenboards' ),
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
		} catch ( ZenboardsInvalidArgumentException $e ) {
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
				'message' => __( 'Invalid board id', 'zenboards' ),
			] );
		}

		$board->set_board_status( 'closed' );
		$result = $board->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		wp_send_json_success( [ 'message' => __( 'Board closed successfully.', 'zenboards' ) ] );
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
				'message' => __( 'Invalid board id', 'zenboards' ),
			] );
		}
		try {
			$board->delete();
			wp_send_json_success( [ 'message' => 'Board deleted successfully.' ] );
		} catch ( ZenboardsException $e ) {
			wp_send_json_error( [ 'message' => $e->get_wp_error()->get_error_message() ] );
		}
	}

	private function get_board_array( \ZenBoards\Entities\Board $board ): array {
		return array_merge( $board->get_data(), [
			'id'                  => $board->get_id(),
			'completed_column_id' => $board->get_completed_column_id(),
			'created_at'          => $board->get_date_created_at() ? $board->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
			'updated_at'          => $board->get_date_updated_at() ? $board->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
		] );
	}
}
