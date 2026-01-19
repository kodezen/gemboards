<?php

namespace GemBoards\API;

use GemBoards\Classes\PermissionResolver;
use WP_REST_Controller;
use WP_REST_Server;
use GemBoards\Classes\Exception\GemboardsInvalidArgumentException;
use GemBoards\Collections\NotificationCollection;
use GemBoards\Entities\NotifiedUser;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Notification extends WP_REST_Controller {

	public static function init() {
		$self            = new self();
		$self->namespace = 'gemboards/v1';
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
					'permission_callback' => function () {
						if ( ! current_user_can( 'read' ) ) {
							return new \WP_Error(
								'rest_forbidden_context',
								esc_html__( 'Sorry, you are not allowed to access this API.', 'gemboards' ),
								array( 'status' => rest_authorization_required_code() )
							);
						}

						return true;
					},
					'args'                => [
						'page'     => [
							'type'        => 'integer',
							'required'    => false,
							'default'     => 1,
							'description' => __( 'Page number', 'gemboards' ),
						],
						'per_page' => [
							'type'        => 'integer',
							'required'    => false,
							'default'     => 10,
							'description' => __( 'Per Page number', 'gemboards' ),
						],
					],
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
					'permission_callback' => function () {
						if ( ! current_user_can( 'read' ) ) {
							return new \WP_Error(
								'rest_forbidden_context',
								esc_html__( 'Sorry, you are not allowed to access this API.', 'gemboards' ),
								array( 'status' => rest_authorization_required_code() )
							);
						}

						return true;
					},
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
					'permission_callback' => function () {
						if ( ! current_user_can( 'read' ) ) {
							return new \WP_Error(
								'rest_forbidden_context',
								esc_html__( 'Sorry, you are not allowed to access this API.', 'gemboards' ),
								array( 'status' => rest_authorization_required_code() )
							);
						}

						return true;
					},
					'args'                => [
						'id' => [
							'type'        => 'integer',
							'required'    => true,
							'description' => __( 'Board ID', 'gemboards' ),
						],
					],
				],
			]
		);
	}

	public function get_items( $request ) {
		$args = [
			'per_page' => $request->get_param( 'per_page' ),
			'page'     => $request->get_param( 'page' ),
		];

		try {
			$notifications = new NotificationCollection( $args );

			return rest_ensure_response( [
				'pagination' => [
					'per_page' => $request->get_param( 'per_page' ),
					'page'     => $request->get_param( 'page' ),
				],
				'data'       => array_map( fn( \GemBoards\Entities\Notification $notification ) => array_merge( $notification->get_data(), [
					'id'         => $notification->get_id(),
					'created_at' => $notification->get_date_created() ? $notification->get_date_created()->format( 'Y-m-d H:i:s' ) : null,
				] ), $notifications->get_results() ),
			] );
		} catch ( GemboardsInvalidArgumentException $e ) {
			return $e->toWpError();
		}
	}

	public function mark_all_as_read() {
		global $wpdb;
		// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- Doing cache delete under entity's clear_cache method.
		$wpdb->query(
			$wpdb->prepare(
				"UPDATE {$wpdb->prefix}gemboards_boards_notified_user SET is_read = 1 WHERE to_user_id = %d AND is_read = 0", get_current_user_id()
			)
		);
		// phpcs:enable

		( new NotifiedUser() )->clear_cache();

		return rest_ensure_response( [
			'success' => true,
		] );
	}


	public function mark_as_read( $request ) {
		global $wpdb;
		// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- Doing cache delete under entity's clear_cache method.
		$wpdb->query(
			$wpdb->prepare(
				"UPDATE {$wpdb->prefix}gemboards_boards_notified_user SET is_read = 1 WHERE notification_id = %d AND to_user_id = %d", $request->get_param( 'id' ), get_current_user_id()
			)
		);
		// phpcs:enable

		( new NotifiedUser() )->clear_cache();

		return rest_ensure_response( [
			'is_read' => true,
		] );
	}
}
