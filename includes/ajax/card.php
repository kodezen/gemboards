<?php

namespace GemBoards\Ajax;

use GemBoards\Classes\AbstractAjaxHandler;
use GemBoards\Classes\Exception\GemboardsException;
use GemBoards\Classes\Exception\GemboardsInvalidArgumentException;
use GemBoards\Collections\CardAssigneeCollection;
use GemBoards\entities\CardAssignee;
use GemBoards\Utils\Helper;
use WP_Error;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Card extends AbstractAjaxHandler {

	public function __construct() {
		$this->actions = [
			'create_card'        => [
				'callback'   => [ $this, 'create_card' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'id'          => 'integer',
					'title'       => 'string',
					'column_id'   => 'integer',
					'board_id'    => 'integer',
					'sprint_id'   => 'integer',
					'description' => 'post',
					'labels'      => 'string',
					'sort_order'  => 'integer',
					'story_point' => 'integer',
					'due_date'    => 'string',
					'priority'    => 'string',
					'assignees'   => 'string',
				],
			],
			'move_card'          => [
				'callback'   => [ $this, 'move_card' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'card_id'   => 'integer',
					'column_id' => 'integer',
					'sprint_id' => 'integer',
				],
			],
			'sort_cards'         => [
				'callback' => [ $this, 'sort_cards' ],
				'fields'   => [
					'cards' => [
						[
							'card_id'    => 'integer',
							'sort_order' => 'integer',
						],
					],
				],
			],
			'get_card'           => [
				'callback' => [ $this, 'get_card' ],
				'fields'   => [
					'id' => 'integer',
				],
			],
			'archive_card'       => [
				'callback'   => [ $this, 'archive_card' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'card_id' => 'integer',
				],
			],
			'assign_card_users'  => [
				'callback'   => [ $this, 'assign_card_users' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'card_id' => 'integer',
					'user_id' => 'integer',
				],
			],
			'remove_card_users'  => [
				'callback'   => [ $this, 'remove_card_users' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'card_id' => 'integer',
					'user_id' => 'integer',
				],
			],
			'get_card_assignees' => [
				'callback'   => [ $this, 'get_card_assignees' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'card_id' => 'integer',
				],
			],
			'delete_card'        => [
				'callback'   => [ $this, 'delete_card' ],
				'permission' => 'manage_tasks',
				'fields'     => [
					'card_id' => 'integer',
				],
			],
		];
	}

	public function create_card( $request ) {
		$id          = $request['id'] ?? 0;
		$column_id   = $request['column_id'] ?? 0;
		$title       = $request['title'] ?? '';
		$board_id    = $request['board_id'] ?? 0;
		$sort_order  = $request['sort_order'] ?? 1;
		$sprint_id   = $request['sprint_id'] ?? 0; // Optional sprint ID
		$story_point = $request['story_point'] ?? 0; // Optional sprint ID
		$due_date    = $request['due_date'] ?? null;
		$description = $request['description'] ?? '';

		if ( empty( $title ) || empty( $board_id ) || empty( $sort_order ) ) {
			wp_send_json_error( [
				'message' => __( 'Title, Board Id and Sort Order fields are required.', 'gemboards' ),
			] );
		}

		if ( $id ) {
			$card = Helper::get_card( $id );
			if ( ! $card ) {
				wp_send_json_error( [
					'message' => __( 'Invalid card id.', 'gemboards' ),
				] );
			}

			$task_title       = $card->get_task()->post_title;
			$task_description = $card->get_task()->post_content;

			wp_update_post( [
				'ID'           => $card->get_task_id(),
				'post_title'   => $title,
				'post_content' => $description,
			] );

			if ( $task_title !== $title ) {
				do_action( 'gemboards/card/title_updated', $card->get_id(), $title );
			}

			if ( $task_description !== $description ) {
				do_action( 'gemboards/card/description_updated', $card->get_id(), $description );
			}
		} else {
			$card    = new \GemBoards\Entities\Card();
			$task_id = wp_insert_post( [
				'post_title'   => $title,
				'post_content' => $description,
				'post_type'    => Helper::BOARD_TASK_POST_TYPE,
				'post_status'  => 'publish',
				'post_author'  => get_current_user_id(),
			] );
			if ( is_wp_error( $task_id ) ) {
				wp_send_json_error( [
					'message' => $task_id->get_error_message(),
				] );
			}
			$card->set_task_id( $task_id );
		}
		$card->set_column_id( $column_id );
		$card->set_board_id( $board_id );
		$card->set_sprint_id( $sprint_id );
		$card->set_story_point( $story_point );
		$card->set_sort_order( $sort_order );
		$card->set_due_date( $due_date );
		$result = $card->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		if ( ! empty( $request['priority'] ) ) {
			wp_set_object_terms( $card->get_task_id(), $request['priority'], 'gemboards_priority' );
		} else {
			wp_set_object_terms( $card->get_task_id(), [], 'gemboards_priority' );
		}

		if ( ! empty( $request['labels'] ) ) {
			$labels = explode( ',', $request['labels'] );
			wp_set_object_terms( $card->get_task_id(), $labels, 'gemboards_label' );
		} else {
			wp_set_object_terms( $card->get_task_id(), [], 'gemboards_label' );
		}

		$assignees = explode( ',', $request['assignees'] ?? '' );
		if ( ! empty( $assignees ) ) {
			$assignees = array_map( 'trim', $assignees );
			$assignees = array_map( 'absint', $assignees );

			if ( ! empty( $request['id'] ) ) {
				$delete_assignee_ids = [];
				foreach ( $card->get_assignees() as $card_assignee ) {
					if ( ! in_array( $card_assignee->get_user_id(), $assignees, true ) ) {
						$delete_assignee_ids[] = $card_assignee->get_id();
					}
				}

				if ( ! empty( $delete_assignee_ids ) ) {
					try {
						$card_assignees = new CardAssigneeCollection( [
							'per_page' => - 1,
							'where'    => [
								[
									'key'     => 'id',
									'value'   => $delete_assignee_ids,
									'compare' => 'IN',
								],
							],
						] );
						foreach ( $card_assignees->get_results() as $card_assignee ) {
							try {
								$card_assignee->delete();
							} catch ( GemboardsException $e ) {
								Helper::error_log( $e->getMessage() );
							}
						}
					} catch ( GemboardsInvalidArgumentException $e ) {
						Helper::error_log( $e->getMessage() );
					}
				}
			}

			if ( ! empty( $assignees ) ) {
				foreach ( $assignees as $assignee ) {
					$this->assign_user_in_card( absint( $assignee ), $card->get_id() );
				}
			}
		} else {
			if ( ! empty( $request['id'] ) ) {
				foreach ( $card->get_assignees() as $assignee ) {
					try {
						$assignee->delete();
					} catch ( GemboardsException $e ) {
						Helper::error_log( $e->getMessage() );
					}
				}
			}
		}

		$assignee_list = array_map( function ( $assignee ) {
			return [
				'id'     => $assignee->get_user_id(),
				'name'   => get_the_author_meta( 'display_name', $assignee->get_user_id() ),
				'avatar' => get_avatar_url( $assignee->get_user_id(), [ 'size' => 96 ] ),
			];
		}, $card->get_assignees( true ) );
		$activity      = array_map( function ( $comment ) {
			return [
				'id'        => (int) $comment->comment_ID,
				'content'   => $comment->comment_content,
				'date_time' => get_comment_date( 'Y-m-d H:i', $comment ),
				'author'    => $comment->comment_author,
				'avatar'    => get_avatar_url( $comment->user_id, [ 'size' => 96 ] ),
			];
		}, Helper::get_card_activities( $card->get_task_id() ) );
		wp_send_json_success( array_merge( $this->get_card_data( $card ), [
			'assignees' => $assignee_list,
			'activity'  => $activity,
		] ) );
	}

	public function move_card( array $payload ) {
		if ( ! isset( $payload['card_id'] ) ) {
			wp_send_json_error( [
				'message' => 'Card ID is required.',
			] );
		}
		$card_id = $payload['card_id'];
		$card    = Helper::get_card( $card_id );
		if ( ! $card ) {
			wp_send_json_error( [
				'message' => __( 'Invalid card id.', 'gemboards' ),
			] );
		}

		$column_id = $payload['column_id'] ?? 0;
		if ( 0 !== $column_id ) {
			$column = Helper::get_column( $column_id );
			if ( ! $column ) {
				wp_send_json_error( [
					'message' => __( 'Invalid column id.', 'gemboards' ),
				] );
			}

			if ( $card->get_board_id() !== $column->get_board_id() ) {
				wp_send_json_error( [
					'message' => __( 'Invalid column id.', 'gemboards' ),
				]);
			}
		}

		$sprint_id = $payload['sprint_id'] ?? 0;

		$board = $card->get_board();
		if ( ! $board ) {
			wp_send_json_error( [
				'message' => __( 'Invalid card board.', 'gemboards' ),
			] );
		}
		$completed_column_id = $board->get_completed_column_id();
		if ( $completed_column_id && $completed_column_id === $column_id ) {
			$card->set_is_completed( true );
		}

		if ( $column_id ) {
			$card->set_column_id( $column_id );
		}

		$card->set_sprint_id( $sprint_id );

		$result = $card->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		do_action( 'gemboards/card/moved', $card_id, $column_id );
		wp_send_json_success( $this->get_card_data( $card ) );
	}

	public function sort_cards( $request ) {
		$cards = $request['cards'] ?? [];

		if ( empty( $cards ) || ! is_array( $cards ) ) {
			wp_send_json_error( [ 'message' => __('Invalid card data.', 'gemboards') ] );
		}

		foreach ( $cards as $card ) {
			if ( ! isset( $card['card_id'], $card['sort_order'] ) ) {
				wp_send_json_error( [ 'message' => __('Invalid card data.', 'gemboards') ] );
			}

			if ( ! current_user_can( 'manage_tasks', [
				'card_id' => $card['card_id'],
			] ) ) {
				wp_send_json_error( [ 'message' => __( 'You do not have permission to sort cards.', 'gemboards' ) ] );
			}
		}

		$card_ids   = [];
		$conditions = '';

		global $wpdb;
		foreach ( $cards as $card ) {
			$card_id     = absint( $card['card_id'] );
			$sort_order  = absint( $card['sort_order'] );
			$conditions .= $wpdb->prepare(
				"WHEN %d THEN %d \n", $card_id, $sort_order
			);
			$card_ids[]  = $card_id;
		}

		$card_ids_formatter = implode( ',', array_fill( 0, count( $card_ids ), '%d' ) );

		// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery, WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- Clearing cache by calling clear_cache method of entity class.
		$wpdb->query(
			$wpdb->prepare(
				"UPDATE {$wpdb->prefix}gemboards_cards
						SET sort_order = CASE id
						   $conditions
						END
						WHERE id IN ($card_ids_formatter)", ...$card_ids
			)
		);
		// phpcs:enable

		( new \GemBoards\Entities\Card() )->clear_cache();
		do_action( 'gemboards/card/sorted', $cards );
		wp_send_json_success( [ 'message' => 'Cards sorted successfully.' ] );
	}

	public function get_card( $request ) {
		$card_id = $request['id'] ?? 0;
		if ( empty( $card_id ) ) {
			wp_send_json_error( [
				'message' => __( 'Card ID is required.', 'gemboards' ),
			] );
		}
		if ( ! current_user_can( 'manage_tasks', [ 'card_id' => $card_id ] ) ) {
			wp_send_json_error( [
				'message' => __( 'You do not have permission to view this card.', 'gemboards' ),
			]);
		}

		$card = Helper::get_card( $card_id );
		if ( ! $card ) {
			wp_send_json_error( [
				'message' => __( 'Invalid card id.', 'gemboards' ),
			] );
		}

		wp_send_json_success( $this->get_card_data( $card ) );
	}

	public function archive_card( $request ) {
		$card_id = $request['card_id'] ?? 0;

		if ( empty( $card_id ) ) {
			wp_send_json_error( [
				'message' => 'Card ID is required.',
			] );
		}

		$card = Helper::get_card( $card_id );
		if ( ! $card ) {
			wp_send_json_error( [
				'message' => __( 'Invalid card id.', 'gemboards' ),
			] );
		}
		$card->set_archived( true );
		$result = $card->save();
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}
		do_action( 'gemboards/card/archived', $card );
		wp_send_json_success( $this->get_card_data( $card ) );
	}

	public function assign_card_users( $request ) {
		$card_id = (int) $request['card_id'] ?? 0;
		$user_id = (int) $request['user_id'] ?? 0;

		$result = $this->assign_user_in_card( $user_id, $card_id );
		if ( is_wp_error( $result ) ) {
			wp_send_json_error( [
				'message' => $result->get_error_message(),
			] );
		}

		$user = get_user( $user_id );
		wp_send_json_success( [
			'id'     => $user->ID,
			'name'   => $user->display_name,
			'avatar' => get_avatar_url( $user->ID ),
		] );
	}

	private function assign_user_in_card( int $user_id, int $card_id ) {
		if ( empty( $card_id ) || empty( $user_id ) ) {
			return new WP_Error( 'invalid_request', __( 'Card ID and user_id integer are required.', 'gemboards' ) );
		}

		$has_assigned = Helper::get_user_assignee( $card_id, $user_id );
		if ( $has_assigned ) {
			return true;
		}

		$card = Helper::get_card( $card_id );
		if ( ! $card ) {
			return new WP_Error( 'invalid_card_id', __( 'Invalid card id', 'gemboards' ) );
		}

		$card_assignee = new CardAssignee();
		$card_assignee->set_card_id( $card_id );
		$card_assignee->set_user_id( $user_id );
		$result = $card_assignee->save();
		if ( is_wp_error( $result ) ) {
			/** @var WP_Error $result */
			return $result;
		}

		return true;
	}

	public function remove_card_users( $request ) {
		$card_id = (int) $request['card_id'] ?? 0;
		$user_id = (int) $request['user_id'] ?? 0;

		if ( empty( $card_id ) || empty( $user_id ) ) {
			wp_send_json_error( [ 'message' => __( 'Card ID and user_id integer are required.', 'gemboards' ) ] );
		}

		$assignee = Helper::get_user_assignee( $card_id, $user_id );
		if ( ! $assignee ) {
			wp_send_json_error( [
				'message' => __( "User didn't assigned with selected card.", 'gemboards' ),
			] );
		}

		try {
			$assignee->delete();
			do_action( 'gemboards/card/user_removed', $card_id, $user_id );
			wp_send_json_success( [
				'message' => __( 'Users removed successfully.', 'gemboards' ),
				'user_id' => $user_id,
			] );
		} catch ( GemboardsException $e ) {
			wp_send_json_error( [
				'message' => __( 'Failed to delete card assignee!', 'gemboards' ),
			] );
		}
	}

	public function get_card_assignees( $request ) {
		$card_id = $request['card_id'] ?? 0;

		if ( empty( $card_id ) ) {
			wp_send_json_error( [ 'message' => __( 'Card ID is required.', 'gemboards' ) ] );
		}

		$card = Helper::get_card( $card_id );
		if ( ! $card ) {
			wp_send_json_error( [
				'message' => __( 'Invalid Card ID', 'gemboards' ),
			] );
		}

		$user_ids = array_map( fn( $assignee ) => $assignee->get_user_id(), $card->get_assignees() );
		wp_send_json_success( [ 'user_ids' => $user_ids ] );
	}

	public function delete_card( $request ) {
		$card_id = $request['card_id'] ?? 0;

		if ( empty( $card_id ) ) {
			wp_send_json_error( [
				'message' => 'Card ID is required.',
			] );
		}

		$card = Helper::get_card( $card_id );
		if ( ! $card ) {
			wp_send_json_error( [
				'message' => __( 'Invalid Card ID', 'gemboards' ),
			] );
		}

		try {
			$card->delete();
			do_action( 'gemboards/card/deleted', $card_id );
			wp_send_json_success( [ 'message' => __( 'Card deleted successfully.', 'gemboards' ) ] );
		} catch ( GemboardsException $e ) {
			wp_send_json_error( [ 'message' => __( 'Failed to delete card.', 'gemboards' ) ] );
		}
	}

	private function get_card_data( \GemBoards\Entities\Card $card ): array {
		$attachments = array_map( function ( $attachment ) {
			return [
				'id'        => $attachment->get_id(),
				'file_url'  => $attachment->get_file_url(),
				'file_name' => $attachment->get_file_name(),
				'file_type' => $attachment->get_file_type(),
				'file_size' => $attachment->get_file_size(),
				'date'      => $attachment->get_date_created_at(),
			];
		}, $card->get_attachments() );

		$labels      = get_the_terms( $card->get_task_id(), GEMBOARDS_PLUGIN_SLUG . '_label' ) ?: [];
		$labels_data = array_map( function ( $term ) {
			return [
				'id'         => (int) $term->term_id,
				'name'       => $term->name,
				'slug'       => $term->slug,
				'bg_color'   => get_term_meta( $term->term_id, 'bg_color', true ) ?: '#cccccc',
				'text_color' => get_term_meta( $term->term_id, 'text_color', true ) ?: '#000000',
			];
		}, $labels );
		$task        = $card->get_task();

		return array_merge( $card->get_data(), [
			'id'          => $card->get_id(),
			'title'       => $task->post_title,
			'description' => $task->post_content,
			'attachments' => $attachments,
			'labels'      => $labels_data,
			'due_date'    => $card->get_due_date() ? $card->get_due_date()->format( 'Y-m-d' ) : null,
			'updated_at'  => $card->get_date_updated() ? $card->get_date_updated()->format( 'Y-m-d H:i:s' ) : null,
		] );
	}
}
