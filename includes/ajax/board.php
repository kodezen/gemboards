<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\Classes\Exception\ZenboardsException;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Collections\BoardCollection;
use ZenBoards\Utils\Helper;

if ( ! defined( "ABSPATH" ) ) {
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
					'board_slug'       => 'string',
					'board_type'       => 'string',
					'owner_id'         => 'integer',
					'project_id'       => 'integer',
					'folder_id'        => 'integer',
					'board_icon_color' => 'string',
					'is_private'       => 'boolean',
				]
			],
			'update_board' => [
				'callback'   => [ $this, 'update_board' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'id'               => 'integer',
					'board_title'      => 'string',
					'board_slug'       => 'string',
					'board_type'       => 'string',
					'owner_id'         => 'integer',
					'project_id'       => 'integer',
					'folder_id'        => 'integer',
					'board_icon_color' => 'string',
					'is_private'       => 'boolean',
				]
			],
			'get_board'    => [
				'callback'   => [ $this, 'get_board' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'id' => 'integer',
				]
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
				]
			],
			'delete_board' => [
				'callback'   => [ $this, 'delete_board' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'id' => 'integer',
				]
			],
		];
	}

	public function create_board( $request ) {
		$title      = $request['board_title'];
		$board_type = $request['board_type'] ?? '';
		$slug       = $request['board_slug'] ?? '';
		$owner_id   = $request['owner_id'] ?? get_current_user_id();
		$project_id = $request['project_id'] ?? 0;
		$folder_id  = $request['folder_id'] ?? null;
		$icon_color = $request['board_icon_color'] ?? '';
		$is_private = $request['is_private'] ?? false;

		if ( empty( $title ) || empty( $board_type ) || empty( $slug ) || empty( $owner_id ) || empty( $project_id ) ) {
			wp_send_json_error( [
				'message' => __( 'All fields are required.', 'zenboards' )
			] );
		}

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
				'message' => $result->get_error_message()
			] );
		}

		wp_send_json_success( array_merge($this->get_board_array( $board ), [
			'columns' => array_map(fn($column) => $column->get_data(), $board->get_columns()),
		]) );
	}

	public function update_board( $request ) {
		$id         = $request['id'] ?? 0;
		$title      = $request['board_title'];
		$board_type = $request['board_type'] ?? '';
		$owner_id   = $request['owner_id'] ?? get_current_user_id();
		$project_id = $request['project_id'] ?? 0;
		$folder_id  = $request['folder_id'] ?? null;
		$icon_color = $request['board_icon_color'] ?? '';
		$is_private = $request['is_private'] ?? false;

		$board = Helper::get_board( $id );
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid board id', 'zenboards' )
			] );
		}
		if ( isset( $title ) ) {
			$board->set_title( $title );
		}

		if ( isset( $board_type ) ) {
			$board->set_board_type( $board_type );
		}

		if ( isset( $owner_id ) ) {
			$board->set_owner_id( $owner_id );
		}

		if ( isset( $project_id ) ) {
			$board->set_project_id( $project_id );
		}

		if ( isset( $folder_id ) ) {
			$board->set_folder_id( $folder_id );
		}

		if ( isset( $icon_color ) ) {
			$board->set_icon_color( $icon_color );
		}

		if ( isset( $is_private ) ) {
			$board->set_is_private( $is_private );
		}

		$result = $board->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message()
			] );
		}

		wp_send_json_success( $this->get_board_array( $board ) );
	}

	public function get_board( $request ) {
		$id = $request['id'] ?? 0;

		if ( empty( $id ) ) {
			wp_send_json_error( [
				'message' => __( 'Board ID is required.', 'zenboards' )
			] );
		}

		$board = Helper::get_board( $id );
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid board id', 'zenboards' )
			] );
		}

		wp_send_json_success( $this->get_board_array( $board ) );
	}

	public function get_boards() {
		try {
			$boards = new BoardCollection( [
				'per_page' => - 1
			] );
			$boards = array_map( fn( $board ) => $this->get_board_array( $board ), $boards->get_results() );
			wp_send_json_success( $boards );
		} catch ( ZenboardsInvalidArgumentException $e ) {
			wp_send_json_error( [
				'message' => $e->get_wp_error()->get_error_message()
			] );
		}

	}

	public function close_board( $request ) {
		$id = $request['id'] ?? 0;

		if ( empty( $id ) ) {
			wp_send_json_error( [
				'message' => 'Board ID is required.'
			] );
		}

		$board = Helper::get_board( $id );
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid board id', 'zenboards' )
			] );
		}

		$board->set_board_status( 'closed' );
		$result = $board->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message()
			] );
		}

		wp_send_json_success( [ 'message' => __( 'Board closed successfully.', 'zenboards' ) ] );
	}

	public function delete_board( $request ) {
		$id = $request['id'] ?? 0;

		if ( empty( $id ) ) {
			wp_send_json_error( [
				'message' => 'Board ID is required.'
			] );
		}

		$board = Helper::get_board( $id );
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid board id', 'zenboards' )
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
			'id' => $board->get_id(),
			'created_at' => $board->get_date_created_at() ? $board->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
			'updated_at' => $board->get_date_updated_at() ? $board->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
		] );
	}
}
