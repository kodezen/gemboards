<?php

namespace ZenBoards\API;

use WP_REST_Controller;
use WP_REST_Server;
use WP_REST_Request;
use WP_Error;
use ZenBoards\WpOrm\DB;
use ZenBoards\Utils\Helper;


if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Notification extends WP_REST_Controller {
	public static function init() {
		$self            = new self();
		$self->namespace = 'zenboards/v1';
		$self->rest_base = 'notifications';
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
				],
			]
		);

		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/mark_as_read',
			[
				[
					'methods'             => WP_REST_Server::EDITABLE,
					'callback'            => [ $this, 'mark_all_as_read' ],
					'permission_callback' => 'is_user_logged_in',
					'args'                => [],
				],
			]
		);

		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/(?P<id>\d+)',
			[
				[
					'methods'             => WP_REST_Server::CREATABLE,
					'callback'            => [ $this, 'mark_as_read' ],
					'permission_callback' => 'is_user_logged_in',
					'args'                => [
						'id' => [
							'type'        => 'integer',
							'required'    => true,
							'description' => __( 'Board ID', 'zenboards' ),
						],
					],
				],
			]
		);
	}

	public function get_items( $request ) {

		$page     = max( 1, (int) $request->get_param( 'page' ) );
		$per_page = min( 100, (int) $request->get_param( 'per_page' ) ?: 10 ); // default to 10, max 100
		$offset   = ( $page - 1 ) * $per_page;

		$results = ( new DB( Helper::BOARDS_NOTIFICATION_TABLE, 'nt' ) )
			->select( [ 'nt.*', 'ntu.is_read' ] )
			->join( Helper::BOARDS_NOTIFIED_USER_TABLE, 'ntu', 'nt.id = ntu.notification_id' )
			->where( 'ntu.to_user_id', '=', get_current_user_id(), '%d' )
			->limit( $per_page )
			->offset( $offset )
			->latest()
			->get()
			->each( function ( \ZenBoards\WpOrm\Model $d ): \ZenBoards\WpOrm\Model {
				$d->meta    = json_decode( $d->meta ?? '{}' );
				$d->is_read = (bool) absint( $d->is_read );

				return $d;
			} )
			->toArray();

		return rest_ensure_response( $results );
	}

	public function mark_all_as_read( $request ) {
		$updated = ( new DB( Helper::BOARDS_NOTIFIED_USER_TABLE ) )
			->where( 'to_user_id', '=', get_current_user_id() )
			->where( 'is_read', '=', 0 )
			->update( [
				'is_read' => true,
			] );

		return rest_ensure_response( [
			'success' => (bool) $updated
		] );
	}


	public function mark_as_read( $request ) {
		$updated = ( new DB( Helper::BOARDS_NOTIFIED_USER_TABLE ) )
			->where( 'notification_id', '=', (int) $request->get_param( 'id' ) )
			->update( [
				'is_read' => true,
			] );

		return rest_ensure_response( [
			'is_read' => (bool) $updated
		] );
	}
}
