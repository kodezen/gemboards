<?php

namespace ZenBoards\Collections;

use ZenBoards\Classes\AbstractCollection;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Entities\Card;

class CardCollection extends AbstractCollection {

	protected string $table = 'zenboards_cards';

	protected string $object_type = 'card';

	protected string $primary_key = 'id';

	protected string $orderBy = 'id'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	protected string $order = 'ASC';
	protected string $returnType = Card::class; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase

	/**
	 * @throws ZenboardsInvalidArgumentException
	 */
	public static function get_cards_by_assignee( array $user_ids = [], array $conditions = [] ): array {
		$card_assignees = new CardAssigneeCollection( [
			'per_page' => - 1,
			'where'    => [
				[
					'key'     => 'user_id',
					'value'   => $user_ids,
					'compare' => 'IN',
				]
			]
		] );
		$card_ids       = array_map( fn( $card_assignee ) => $card_assignee->get_card_id(), $card_assignees->get_results() );

		if ( empty( $card_ids ) ) {
			return [];
		}

		return ( ( new self( [
			'per_page' => - 1,
			'where'    => array_merge( [
				[
					'key'     => 'id',
					'value'   => $card_ids,
					'compare' => 'IN',
				]
			], $conditions )
		] ) )->get_results() ?? [] );
	}

	/**
	 * @throws ZenboardsInvalidArgumentException
	 */
	public static function get_cards_no_assignee( int $board_id, int $column_id ): array {
		global $wpdb;
		$results = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT
							c.id
						FROM
							{$wpdb->prefix}zenboards_cards AS c
							LEFT JOIN {$wpdb->prefix}zenboards_card_assignees AS ca ON ca.card_id = c.id
						WHERE
							ca.card_id IS NULL AND c.column_id = %d AND c.board_id = %d", $column_id, $board_id
			)
		);

		$card_ids = array_map( fn( $result ) => $result->id, $results );
		if ( empty( $card_ids ) ) {
			return [];
		}

		return ( ( new self( [
			'per_page' => - 1,
			'where'    => [
				[
					'key'     => 'id',
					'value'   => $card_ids,
					'compare' => 'IN',
				]
			]
		] ) )->get_results() ?? [] );
	}
}
