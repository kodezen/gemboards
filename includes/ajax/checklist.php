<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\Entities\TaskChecklist;
use ZenBoards\Utils\Helper;
use ZenBoards\WpOrm\DB;

class Checklist extends AbstractAjaxHandler {

	public function __construct() {
		$this->actions = [
			'add_checklist_item'    => [
				'callback'   => [ $this, 'add_checklist_item' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'task_id' => 'integer',
					'label'   => 'string',
				],
			],
			'toggle_checklist_item' => [
				'callback'   => [ $this, 'toggle_checklist_item' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'id'         => 'integer',
					'is_checked' => 'integer',
				],
			],
			'get_checklist'         => [
				'callback'   => [ $this, 'get_checklist' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'task_id' => 'integer',
				],
			],
			'delete_checklist_item' => [
				'callback'   => [ $this, 'delete_checklist_item' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'id' => 'integer',
				],
			],
			'update_checklist_sort' => [
				'callback'   => [ $this, 'update_checklist_sort' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'items' => 'array',
				],
			],
			'update_checklist_item' => [
				'callback'   => [ $this, 'update_checklist_item' ],
				'permission' => 'manage_tasks',
				'fields'     => [
						'id'    => 'integer',
						'label' => 'string',
				],
			],
		];
	}

	public function add_checklist_item( $request ) {
		if ( ! isset( $request['task_id'], $request['label'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Task ID and label are required.', 'zenboards' ) ] );
		}

		$task_id = $request['task_id'];
		$label   = $request['label'];

		$checklist = new TaskChecklist();
		$checklist->set_task_id( $task_id );
		$checklist->set_label( $label );
		$result = $checklist->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message()
			] );
		}

		wp_send_json_success( [
			'id'         => $checklist->get_id(),
			'label'      => $label,
			'is_checked' => $checklist->is_checked()
		] );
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

		wp_send_json_success( [ 'id' => $id, 'is_checked' => $is_checked ] );
	}

	public function get_checklist( $request ) {
		if ( ! isset( $request['task_id'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Task ID is required.', 'zenboards' ) ] );
		}

		$task_id = $request['task_id'];
		$card    = Helper::get_card_by_task_id( $task_id );
		if ( ! $card ) {
			wp_send_json_error( [
				'message' => __( 'Invalid Task ID.', 'zenboards' )
			] );
		}

		wp_send_json_success(
			array_map( fn( $checklist ) => [
				'id'         => $checklist->get_id(),
				'label'      => $checklist->get_label(),
				'is_checked' => $checklist->is_checked(),
				'sort_order' => $checklist->get_sort_order(),
			], $card->get_checklists() )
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
		$checklist->delete();

		wp_send_json_success( [ 'message' => __( 'Checklist deleted successfully.', 'zenboards' ) ] );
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
			$conditions      .= $wpdb->prepare(
				"WHEN %d THEN %d \n", $checklist_id, $sort_order
			);
			$checklist_ids[] = $checklist_id;
		}
		$checklist_ids_formatter = implode( ',', array_fill( 0, count( $checklist_ids ), '%d' ) );

		$wpdb->query(
			$wpdb->prepare(
				"UPDATE {$wpdb->prefix}zenboards_cards
						SET sort_order = CASE id
						   $conditions
						END
						WHERE id IN ($checklist_ids_formatter)", ...$checklist_ids
			)
		);

		( new TaskChecklist() )->clear_cache();
		wp_send_json_success( [
			'message' => __( 'Checklist sorted successfully.', 'zenboards' )
		] );
	}
	public function update_checklist_item( $request ) {
    if ( ! isset( $request['id'], $request['label'] ) ) {
        wp_send_json_error([
            'message' => __( 'Checklist ID and label are required.', 'zenboards' )
        ]);
    }

    $id    = absint( $request['id'] );
    $label = sanitize_text_field( $request['label'] );

    $checklist = Helper::get_checklist( $id );
    if ( ! $checklist ) {
        wp_send_json_error([
            'message' => __( 'Invalid Checklist ID.', 'zenboards' )
        ]);
    }

    $checklist->set_label( $label );
    $result = $checklist->save();

    if ( is_wp_error( $result ) ) {
        wp_send_json_error([
            'message' => $result->get_error_message()
        ]);
    }

    wp_send_json_success([
        'id'    => $id,
        'label' => $label,
    ]);
	}

}
