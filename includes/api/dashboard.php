<?php

namespace ZenBoards\API;

use stdClass;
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

class Dashboard {

	/**
	 * The namespace of this controller's route.
	 *
	 * @var string
	 */
	protected string $namespace;

	/**
	 * The base of this controller's route.
	 *
	 * @var string
	 */
	protected string $rest_base;

	public static function init() {
		$self            = new self();
		$self->namespace = 'zenboards/v1';
		$self->rest_base = 'dashboard';
		add_action( 'rest_api_init', [ $self, 'register_routes' ] );
	}

	public function register_routes() {
		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/overview',
			[
				[
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => [ $this, 'get_overview' ],
					'permission_callback' => [ $this, 'can_view_overview' ],
					'args'                => [],
					'schema'              => [ $this, 'get_overview_schema' ],
				],
			]
		);
	}

	public function can_view_overview( WP_REST_Request $request ): bool {
		// @TODO - Check current user's role
		return true;
	}

	public function get_overview_schema() {
		return Helper::config( 'api_schemas.dashboard_overview' );
	}

	public function get_overview() {
		global $wpdb;
		$result = $wpdb->get_row(
			$wpdb->prepare(
				"SELECT
						  SUM(IF(cnt > 0, 1, 0)) AS assigned_count,
						  SUM(IF(cnt = 0, 1, 0)) AS unassigned_count,
						  SUM(IF(t.is_completed = 0, 1, 0)) AS in_progress_count,
						  SUM(IF(t.is_completed = 1, 1, 0)) AS completed_count
						FROM (
						  SELECT c.id, c.is_completed, COUNT(ca.card_id) AS cnt
						  FROM {$wpdb->prefix}zenboards_cards c
						  LEFT JOIN {$wpdb->prefix}zenboards_card_assignees ca
						    ON c.id = ca.card_id
						  GROUP BY c.id
						) AS t;"
			)
		);

		if ( ! $result instanceof stdClass ) {
			wp_send_json( (object) [
				'assigned_count'    => 0,
				'unassigned_count'  => 0,
				'in_progress_count' => 0,
				'completed_count'   => 0,
			] );
		}

		$result->assigned_count    = (int) $result->assigned_count;
		$result->unassigned_count  = (int) $result->unassigned_count;
		$result->in_progress_count = (int) $result->in_progress_count;
		$result->completed_count   = (int) $result->completed_count;

		wp_send_json( $result );
	}
}
