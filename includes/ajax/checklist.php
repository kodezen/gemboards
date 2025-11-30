<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\Classes\Exception\ZenboardsException;
use ZenBoards\Entities\TaskChecklist;
use ZenBoards\Entities\TaskChecklistGroup;
use ZenBoards\Utils\Helper;

class Checklist extends AbstractAjaxHandler {

	public function __construct() {
		$this->actions = [
			'create_checklist_group' => [
				'callback'   => [ $this, 'create_checklist_group' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'card_id' => 'integer',
					'label'   => 'string',
				],
			],
			'fetch_checklist_group'  => [
				'callback'   => [ $this, 'fetch_checklist_group' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'card_id' => 'integer',
				],
			],
			'update_checklist_group' => [
				'callback'   => [ $this, 'update_checklist_group' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'id'    => 'integer',
					'label' => 'string',
				],
			],
			'delete_checklist_group' => [
				'callback'   => [ $this, 'delete_checklist_group' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'id' => 'integer',
				],
			],
			'add_checklist_item'     => [
				'callback'   => [ $this, 'add_checklist_item' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'checklist_group_id' => 'integer',
					'label'              => 'string',
				],
			],
			'toggle_checklist_item'  => [
				'callback'   => [ $this, 'toggle_checklist_item' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'id'         => 'integer',
					'is_checked' => 'integer',
				],
			],
			'get_checklist'          => [
				'callback'   => [ $this, 'get_checklist' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'card_id' => 'integer',
				],
			],
			'delete_checklist_item'  => [
				'callback'   => [ $this, 'delete_checklist_item' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'id' => 'integer',
				],
			],
			'update_checklist_sort'  => [
				'callback'   => [ $this, 'update_checklist_sort' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'items' => 'array',
				],
			],
			'update_checklist_item'  => [
				'callback'   => [ $this, 'update_checklist_item' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'id'    => 'integer',
					'label' => 'string',
				],
			],
		];
	}

	public function create_checklist_group( array $payload ) {
		if ( ! isset( $payload['card_id'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Card ID is required.', 'zenboards' ) ] );
		}

		if ( ! isset( $payload['label'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Checklist label is required.', 'zenboards' ) ] );
		}

		$card_id = $payload['card_id'];
		$card    = Helper::get_card( $card_id );
		if ( ! $card ) {
			wp_send_json_error( [ 'message' => __( 'Invalid Card ID.', 'zenboards' ) ] );
		}

		$checklist_group = new TaskChecklistGroup();
		$checklist_group->set_card_id( $card_id );
		$checklist_group->set_label( $payload['label'] );
		$result = $checklist_group->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		wp_send_json_success( array_merge( $checklist_group->get_data(), [
			'id'         => $checklist_group->get_id(),
			'created_at' => ! empty( $checklist_group->get_date_created_at() ) ? $checklist_group->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
			'updated_at' => ! empty( $checklist_group->get_date_updated_at() ) ? $checklist_group->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
		] ) );
	}

	public function fetch_checklist_group( array $payload ) {
		// @TODO: Need to cross check this ajax

		if ( ! isset( $payload['card_id'] ) ) {
			wp_send_json_error([
				'message' => __( 'Card ID is required.', 'zenboards' ),
			]);
		}

		$card_id = intval( $payload['card_id'] );
		$card    = Helper::get_card( $card_id );

		if ( ! $card ) {
			wp_send_json_error([
				'message' => __( 'Invalid Card ID.', 'zenboards' ),
			]);
		}

		$groups = $card->get_checklist_groups();

		$response = [];

		foreach ( $groups as $group ) {
			$items = $group->get_checklists();

			$formatted_items = array_map( function ( $item ) {
				return array_merge(
					$item->get_data(),
					[
						'id'         => $item->get_id(),
						'created_at' => $item->get_date_created_at()
							? $item->get_date_created_at()->format('Y-m-d H:i:s')
							: null,
						'updated_at' => $item->get_date_updated_at()
							? $item->get_date_updated_at()->format('Y-m-d H:i:s')
							: null,
					]
				);
			}, $items );

			$response[] = array_merge(
				$group->get_data(),
				[
					'id'         => $group->get_id(),
					'created_at' => $group->get_date_created_at()
						? $group->get_date_created_at()->format('Y-m-d H:i:s')
						: null,
					'updated_at' => $group->get_date_updated_at()
						? $group->get_date_updated_at()->format('Y-m-d H:i:s')
						: null,
					'items'      => $formatted_items,
				]
			);
		}

		wp_send_json_success( $response );
	}

	public function update_checklist_group( array $payload ) {
		if ( ! isset( $payload['id'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Checklist group ID is required.', 'zenboards' ) ] );
		}

		if ( ! isset( $payload['label'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Checklist group label is required.', 'zenboards' ) ] );
		}

		$checklist_group = Helper::get_checklist_group( $payload['id'] );
		if ( ! $checklist_group ) {
			wp_send_json_error( [ 'message' => __( 'Invalid Checklist group ID.', 'zenboards' ) ] );
		}

		$checklist_group->set_label( $payload['label'] );
		$result = $checklist_group->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		wp_send_json_success( array_merge( $checklist_group->get_data(), [
			'id'         => $checklist_group->get_id(),
			'created_at' => ! empty( $checklist_group->get_date_created_at() ) ? $checklist_group->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
			'updated_at' => ! empty( $checklist_group->get_date_updated_at() ) ? $checklist_group->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
		] ) );
	}

	public function delete_checklist_group( array $payload ) {
		if ( ! isset( $payload['id'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Checklist group ID is required.', 'zenboards' ) ] );
		}

		$checklist_group = Helper::get_checklist_group( $payload['id'] );
		if ( ! $checklist_group ) {
			wp_send_json_error( [ 'message' => __( 'Invalid Checklist group ID.', 'zenboards' ) ] );
		}

		try {
			$checklist_group->delete();
			wp_send_json_success( [ 'message' => __( 'Checklist group deleted successfully.', 'zenboards' ) ] );
		} catch ( ZenboardsException $e ) {
			wp_send_json_error( [ 'message' => $e->get_wp_error()->get_error_message() ] );
		}
	}

	public function add_checklist_item( $request ) {
		if ( ! isset( $request['checklist_group_id'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Checklist group ID is required.', 'zenboards' ) ] );
		}

		if ( ! isset( $request['label'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Checklist label is required.', 'zenboards' ) ] );
		}

		$checklist_group_id = $request['checklist_group_id'];
		$checklist_group    = Helper::get_checklist_group( $checklist_group_id );
		if ( ! $checklist_group ) {
			wp_send_json_error( [ 'message' => __( 'Invalid checklist group id.', 'zenboards' ) ] );
		}

		$checklist = new TaskChecklist();
		$checklist->set_checklist_group_id( $checklist_group_id );
		$checklist->set_card_id( $checklist_group->get_card_id() );
		$checklist->set_label( $request['label'] );
		$result = $checklist->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		wp_send_json_success( array_merge( $checklist->get_data(), [
			'id'         => $checklist->get_id(),
			'created_at' => ! empty( $checklist->get_date_created_at() ) ? $checklist->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
			'updated_at' => ! empty( $checklist->get_date_updated_at() ) ? $checklist->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
		] ) );
	}

	public function toggle_checklist_item( $request ) {
		if ( ! isset( $request['id'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Checklist ID are required.', 'zenboards' ) ] );
		}

		$id         = $request['id'];
		$is_checked = Helper::string_to_bool( $request['is_checked'] ?? false );

		$checklist = Helper::get_checklist( $id );
		if ( ! $checklist ) {
			wp_send_json_error( [ 'message' => __( 'Invalid checklist id.', 'zenboards' ) ] );
		}
		$checklist->set_is_checked( $is_checked );
		$result = $checklist->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		wp_send_json_success( [
			'id'         => $id,
			'is_checked' => $is_checked,
		] );
	}

	public function get_checklist( $request ) {
		if ( ! isset( $request['card_id'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Card ID is required.', 'zenboards' ) ] );
		}

		$card = Helper::get_card( $request['card_id'] );
		if ( ! $card ) {
			wp_send_json_error( [
				'message' => __( 'Invalid Card ID.', 'zenboards' ),
			] );
		}

		wp_send_json_success(
			array_map( function ( $checklist_group ) {
				return [
					'id'      => $checklist_group->get_id(),
					'card_id' => $checklist_group->get_card_id(),
					'label'   => $checklist_group->get_label(),
					'items'   => array_map( fn( $checklist ) => array_merge( $checklist->get_data(), [
						'id'         => $checklist->get_id(),
						'created_at' => ! empty( $checklist->get_date_created_at() ) ? $checklist->get_date_created_at()->format( 'Y-m-d H:i:s' ) : null,
						'updated_at' => ! empty( $checklist->get_date_updated_at() ) ? $checklist->get_date_updated_at()->format( 'Y-m-d H:i:s' ) : null,
					] ), $checklist_group->get_checklists() ),
				];
			}, $card->get_checklist_groups() )
		);
	}

	public function delete_checklist_item( $request ) {
		if ( ! isset( $request['id'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Checklist ID is required.', 'zenboards' ) ] );
		}

		$id        = $request['id'];
		$checklist = Helper::get_checklist( $id );
		if ( ! $checklist ) {
			wp_send_json_error( [ 'message' => __( 'Invalid Checklist ID.', 'zenboards' ) ] );
		}

		try {
			$checklist->delete();
			wp_send_json_success( [ 'message' => __( 'Checklist deleted successfully.', 'zenboards' ) ] );
		} catch ( ZenboardsException $e ) {
			wp_send_json_error( [ 'message' => $e->get_wp_error()->get_error_message() ] );
		}
	}

	public function update_checklist_sort( $request ) {
		if ( ! isset( $request['items'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Items are required.', 'zenboards' ) ] );
		}

		$items         = $request['items'];
		$checklist_ids = [];
		$conditions    = '';

		global $wpdb;
		foreach ( $items as $item ) {
			if ( ! isset( $item['id'], $item['sort_order'] ) ) {
				continue;
			}

			$checklist_id    = absint( $item['id'] );
			$sort_order      = absint( $item['sort_order'] );
			$conditions     .= $wpdb->prepare(
				"WHEN %d THEN %d \n", $checklist_id, $sort_order
			);
			$checklist_ids[] = $checklist_id;
		}
		$checklist_ids_formatter = implode( ',', array_fill( 0, count( $checklist_ids ), '%d' ) );

		// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare, WordPress.DB.DirectDatabaseQuery.NoCaching -- Clearing cach calling clear_cache method of entity class.
		$wpdb->query(
			$wpdb->prepare(
				"UPDATE {$wpdb->prefix}zenboards_cards
						SET sort_order = CASE id
						   $conditions
						END
						WHERE id IN ($checklist_ids_formatter)", ...$checklist_ids
			)
		);
		// phpcs:enable

		( new TaskChecklist() )->clear_cache();
		wp_send_json_success( [
			'message' => __( 'Checklist sorted successfully.', 'zenboards' ),
		] );
	}

	public function update_checklist_item( $request ) {
		if ( ! isset( $request['id'], $request['label'] ) ) {
			wp_send_json_error( [
				'message' => __( 'Checklist ID and label are required.', 'zenboards' ),
			] );
		}

		$id    = absint( $request['id'] );
		$label = sanitize_text_field( $request['label'] );

		$checklist = Helper::get_checklist( $id );
		if ( ! $checklist ) {
			wp_send_json_error( [
				'message' => __( 'Invalid Checklist ID.', 'zenboards' ),
			] );
		}

		$checklist->set_label( $label );
		$result = $checklist->save();

		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		wp_send_json_success( [
			'id'    => $id,
			'label' => $label,
		] );
	}

}
