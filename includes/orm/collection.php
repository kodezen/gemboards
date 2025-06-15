<?php

namespace ZenBoards\Orm;

use ZenBoards\Classes\Exception\ZenboardsException;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Collection class wrapping arrays of Model instances.
 */
class Collection implements \IteratorAggregate, \Countable {

	/**
	 * Items array.
	 *
	 * @var array
	 */
	protected array $items;

	/**
	 * Constructor.
	 *
	 * @param array $items Array of Model instances or arrays.
	 */
	public function __construct( array $items = [] ) {
		$this->items = $items;
	}

	/**
	 * Map each item with callback and return new Collection.
	 *
	 * @param callable $callback Callback function.
	 *
	 * @return static
	 */
	public function map( callable $callback ): self {
		return new static( array_map( $callback, $this->items ) );
	}

	/**
	 * Execute callback for each item; returns self.
	 *
	 * @param callable $callback Callback function.
	 *
	 * @return $this
	 */
	public function each( callable $callback ): self {
		foreach ( $this->items as $item ) {
			$callback( $item );
		}
		return $this;
	}

	/**
	 * Filter items and return new Collection.
	 *
	 * @param callable $callback Callback function.
	 *
	 * @return static
	 */
	public function filter( callable $callback ): self {
		return new static( array_filter( $this->items, $callback ) );
	}

	/**
	 * Get all items as array.
	 *
	 * @return array
	 */
	public function all(): array {
		return $this->items;
	}

	/**
	 * Convert all items to arrays.
	 *
	 * @return array
	 */
	public function toArray(): array {
		return array_map(
			static function ( $item ) {
				return $item instanceof Model ? $item->toArray() : $item;
			},
			$this->items
		);
	}

	/**
	 * Convert to JSON string.
	 *
	 * @return string
	 */
	public function toJson(): string {
		return wp_json_encode( $this->toArray() );
	}

	/**
	 * Get iterator.
	 *
	 * @return \ArrayIterator
	 */
	public function getIterator(): \ArrayIterator {
		return new \ArrayIterator( $this->items );
	}

	/**
	 * Count items.
	 *
	 * @return int
	 */
	public function count(): int {
		return count( $this->items );
	}
}
