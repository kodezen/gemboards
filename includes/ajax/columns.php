<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\Classes\Exception\ZenboardsException;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Collections\ColumnCollection;
use ZenBoards\Entities\Column;
use ZenBoards\WpOrm\DB;
use ZenBoards\Schemas\ColumnSchema;
use ZenBoards\Utils\Helper;

if ( ! defined( "ABSPATH" ) ) {
	exit;
}

class Columns extends AbstractAjaxHandler {
	public function __construct() {
		$this->actions = [
			'create_column'     => [
				'callback'   => [ $this, 'create_column' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'id'           => 'integer',
					'column_title' => 'string',
					'board_id'     => 'integer',
					'column_slug'  => 'string',
					'column_color' => 'string',
					'sort_order'   => 'integer',
				]
			],
			'sort_column_order' => [
				'callback'   => [ $this, 'sort_column_order' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'column_id'  => 'integer',
					'sort_order' => 'integer',
				]
			],
			'get_column'        => [
				'callback'   => [ $this, 'get_column' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'column_id' => 'integer',
				]
			],
			'get_columns'       => [
				'callback'   => [ $this, 'get_columns' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'board_id' => 'integer', // Optional, can be used to filter columns by board
				]
			],
			'delete_column'     => [
				'callback'   => [ $this, 'delete_column' ],
				'permission' => 'manage_boards',
				'fields'     => [
					'column_id' => 'integer',
				]
			],
		];
	}

	public function create_column( $request ) {
		if ( ! isset( $request['column_title'], $request['board_id'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Column title and board ID are required.', 'zenboards' ),
			] );
		}

		$id          = $request['id'] ?? 0;
		$title       = $request['column_title'];
		$board_id    = $request['board_id'];
		$column_slug = $request['column_slug'] ?? sanitize_title( $title );
		$sort_order  = $request['sort_order'] ?? 0;
		$color       = $request['column_color'] ?? null;

		if ( $id ) {
			$column = Helper::get_column( $id );
			if ( ! $column ) {
				wp_send_json_error( [
					'message' => __( 'Invalid column id.', 'zenboards' ),
				] );
			}
		} else {
			$column = new Column();
		}

		$column->set_board_id( $board_id );
		$column->set_title( $title );
		$column->set_slug( $column_slug );
		$column->set_color( $color );
		$column->set_sort_order( $sort_order );
		$result = $column->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message()
			] );
		}

		wp_send_json_success( $this->get_column_data( $column ) );
	}

	public function sort_column_order( $request ) {
		if ( ! isset( $request['column_id'] ) ) {
			wp_send_json_error( [
				'message' => 'Column ID is required.'
			] );
		}

		$column_id  = $request['column_id'];
		$sort_order = $request['sort_order'] ?? 1;

		$column = Helper::get_column( $column_id );
		if ( ! $column ) {
			wp_send_json_error( [
				'message' => __( 'Invalid column id.', 'zenboards' ),
			] );
		}
		$column->set_sort_order( $sort_order );
		$result = $column->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		wp_send_json_success(
			$this->get_column_data( $column )
		);
	}

	public function get_column( $request ) {
		if ( ! isset( $request['column_id'] ) ) {
			wp_send_json_error( [
				'message' => 'Column ID is required.'
			] );
		}

		$column_id = $request['column_id'];
		$column    = Helper::get_column( $column_id );
		if ( ! $column ) {
			wp_send_json_error( [
				'message' => __( 'Invalid column id.', 'zenboards' ),
			] );
		}

		wp_send_json_success( $this->get_column_data( $column ) );
	}

	public function get_columns( $request ) {
		$board_id = $request['board_id'] ?? 0;

		$args = [
			'per_page' => - 1
		];

		if ( $board_id ) {
			$args['where'] = [
				[
					'key'   => 'board_id',
					'value' => $board_id,
				]
			];
		}


		try {
			$columns = new ColumnCollection( $args );
			$columns = array_map( fn( $column ) => $this->get_column_data( $column ), $columns->get_results() );
			wp_send_json_success( $columns );
		} catch ( ZenboardsInvalidArgumentException $e ) {
			wp_send_json_error( [
				'message' => $e->getMessage()
			] );
		}
	}

	public function delete_column( $request ) {
		if ( ! isset( $request['column_id'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Column ID is required.', 'zenboards' )
			] );
		}

		$id     = $request['column_id'];
		$column = Helper::get_column( $id );
		if ( ! $column ) {
			wp_send_json_error( [
				'message' => __( 'Invalid column id.', 'zenboards' )
			] );
		}
		try {
			$column->delete();
			wp_send_json_success( [ 'message' => __( 'Column deleted successfully.', 'zenboards' ) ] );
		} catch ( ZenboardsException $e ) {
			wp_send_json_error( [ 'message' => $e->get_wp_error()->get_error_message() ] );
		}
	}

	private function get_column_data( Column $column ): array {
		return array_merge( $column->get_data(), [
			'updated_at' => $column->get_date_updated() ? $column->get_date_updated()->format( 'Y-m-d' ) : null
		] );
	}
}
