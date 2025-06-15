<?php

namespace ZenBoards\Orm;

use ZenBoards\Classes\Exception\ZenboardsException;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Model wrapping DB row data, supports attributes and relations.
 */
class Model {

	/**
	 * Attributes data.
	 *
	 * @var array
	 */
	protected array $attributes;

	/**
	 * Original attributes for dirty checking.
	 *
	 * @var array
	 */
	protected array $original;

	/**
	 * Relations cache.
	 *
	 * @var array
	 */
	protected array $relations = [];

	/**
	 * Constructor.
	 *
	 * @param array $attributes Raw DB row data.
	 */
	public function __construct( array $attributes = [] ) {
		$this->attributes = $attributes;
		$this->original   = $attributes;
	}

	/**
	 * Magic getter for attributes and relations.
	 *
	 * @param string $key Attribute or relation name.
	 *
	 * @return mixed|null
	 * @throws ZenboardsException If relation method exists but fails.
	 */
	public function __get( string $key ) {
		if ( array_key_exists( $key, $this->attributes ) ) {
			return $this->attributes[ $key ];
		}

		if ( method_exists( $this, $key ) ) {
			// Lazy load relation
			if ( ! isset( $this->relations[ $key ] ) ) {
				try {
					$this->relations[ $key ] = $this->$key();
				} catch ( \Exception $e ) {
					throw new ZenboardsException( "Failed to load relation {$key}: " . $e->getMessage() );
				}
			}
			return $this->relations[ $key ];
		}

		return null;
	}

	/**
	 * Magic setter for attributes.
	 *
	 * @param string $key   Attribute key.
	 * @param mixed  $value Attribute value.
	 */
	public function __set( string $key, $value ): void {
		$this->attributes[ $key ] = $value;
	}

	/**
	 * Magic isset.
	 *
	 * @param string $key Attribute key.
	 *
	 * @return bool
	 */
	public function __isset( string $key ): bool {
		return isset( $this->attributes[ $key ] ) || isset( $this->relations[ $key ] );
	}

	/**
	 * Magic unset.
	 *
	 * @param string $key Attribute key.
	 */
	public function __unset( string $key ): void {
		unset( $this->attributes[ $key ], $this->relations[ $key ] );
	}

	/**
	 * Convert model attributes to array.
	 *
	 * @return array
	 */
	public function toArray(): array {
		$data = $this->attributes;

		foreach ( $this->relations as $key => $relation ) {
    			if ( is_array( $relation ) || $relation instanceof Collection ) {
				$data[ $key ] = is_callable( [ $relation, 'toArray' ] ) ? $relation->toArray() : $relation;
			} elseif ( is_object( $relation ) && method_exists( $relation, 'toArray' ) ) {
				$data[ $key ] = $relation->toArray();
			} else {
				$data[ $key ] = $relation;
			}
		}

		return $data;
	}

	/**
	 * Convert model to JSON string.
	 *
	 * @return string
	 */
	public function toJson(): string {
		return wp_json_encode( $this->toArray() );
	}

	/**
	 * Check if attribute is dirty (changed).
	 *
	 * @param string $key Attribute key.
	 *
	 * @return bool
	 */
	public function isDirty( string $key ): bool {
		return ! array_key_exists( $key, $this->original ) || $this->original[ $key ] !== ( $this->attributes[ $key ] ?? null );
	}

	/**
	 * Get all dirty attributes.
	 *
	 * @return array
	 */
	public function getDirty(): array {
		$dirty = [];
		foreach ( $this->attributes as $key => $value ) {
			if ( $this->isDirty( $key ) ) {
				$dirty[ $key ] = $value;
			}
		}
		return $dirty;
	}
}
