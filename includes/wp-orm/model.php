<?php

namespace ZemBoards\WpOrm;

use ZemBoards\WpOrm\Exception\Exceptions;

if ( ! defined('ABSPATH') ) {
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
	 * Schema class for casting attributes.
	 *
	 * @var string|null
	 */
	protected ?string $castSchema = null;

	/**
	 * Schema map for multi-schema casting based on key prefixes.
	 *
	 * @var array<string, string>|null
	 */
	protected ?array $schemaMap = null;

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
	 * Set schema class for casting.
	 *
	 * @param string $schemaClass
	 * @return self
	 * @throws Exceptions
	 */
	public function withSchema( string $schemaClass ): self {
		if ( ! class_exists($schemaClass) || ! property_exists($schemaClass, 'casts') ) {
			throw new Exceptions("Invalid schema class {$schemaClass}");
		}
		$this->castSchema = $schemaClass;
		$this->schemaMap  = null;
		return $this;
	}

	/**
	 * Set schema map for multi-alias casting (e.g., joins).
	 *
	 * @param array<string, string> $map
	 * @return self
	 * @throws Exceptions
	 */
	public function withSchemaMap( array $map ): self {
		foreach ( $map as $prefix => $schemaClass ) {
			if ( ! class_exists($schemaClass) || ! property_exists($schemaClass, 'casts') ) {
				throw new Exceptions("Invalid schema class for prefix '{$prefix}'");
			}
		}
		$this->castSchema = null;
		$this->schemaMap  = $map;
		return $this;
	}

	/**
	 * Cast a value using schema or schema map.
	 *
	 * @param string $key
	 * @param mixed  $value
	 * @return mixed
	 */
	protected function castValue( string $key, $value ) {
		// Schema map support for prefix-based keys like "card_id"
		if ( $this->schemaMap ) {
			foreach ( $this->schemaMap as $prefix => $schemaClass ) {
				if ( str_starts_with($key, $prefix . '_') ) {
					$field    = substr($key, strlen($prefix) + 1);
					$castType = $schemaClass::$casts[ $field ] ?? null;
					return $this->castToType($castType, $value);
				}
			}
		}

		// Single schema fallback
		if ( $this->castSchema && isset($this->castSchema::$casts[ $key ]) ) {
			return $this->castToType($this->castSchema::$casts[ $key ], $value);
		}

		return $value;
	}

	/**
	 * Perform type casting based on cast type.
	 *
	 * @param string|null $type
	 * @param mixed       $value
	 * @return mixed
	 */
	protected function castToType( ?string $type, $value ) {
		switch ( $type ) {
			case 'int':
				return (int) $value;
			case 'float':
				return (float) $value;
			case 'bool':
				return in_array($value, [ 1, '1', true, 'true', 'on' ], true);
			case 'string':
				return is_scalar($value) ? (string) $value : '';
			case 'datetime':
				try {
return new \DateTime($value);
				} catch ( \Exception $e ) {
				return null;
				}
			case 'date':
				try {
return ! empty($value) && '0000-00-00' !== $value ? ( new \DateTime($value) )->format('Y-m-d') : null;
				} catch ( \Exception $e ) {
				return null;
				}
			case 'timestamp':
				return is_numeric($value) ? (int) $value : strtotime($value);
			case 'json':
			case 'array':
				return is_array($value) ? $value : json_decode($value, true);
			case 'object':
				return is_object($value) ? $value : json_decode($value, false);
			case 'html':
				return wp_kses_post( (string) $value);
			case 'url':
				return esc_url_raw( (string) $value);
			case 'email':
				return sanitize_email( (string) $value);
			case 'slug':
				return sanitize_title($value);
			case 'text':
				return sanitize_text_field( (string) $value);
			default:
				return $value;
		}
	}

	/**
	 * Magic getter for attributes and relations.
	 *
	 * @param string $key
	 * @return mixed|null
	 * @throws Exceptions
	 */
	public function __get( string $key ) {
		if ( array_key_exists($key, $this->attributes) ) {
			return $this->castValue($key, $this->attributes[ $key ]);
		}

		if ( method_exists($this, $key) ) {
			if ( ! isset($this->relations[ $key ]) ) {
				try {
					$this->relations[ $key ] = $this->$key();
				} catch ( \Exception $e ) {
					throw new Exceptions("Failed to load relation {$key}: " . $e->getMessage());
				}
			}
			return $this->relations[ $key ];
		}

		return null;
	}

	/**
	 * Magic setter.
	 */
	public function __set( string $key, $value ): void {
		$this->attributes[ $key ] = $value;
	}

	/**
	 * Magic isset.
	 */
	public function __isset( string $key ): bool {
		return isset($this->attributes[ $key ]) || isset($this->relations[ $key ]);
	}

	/**
	 * Magic unset.
	 */
	public function __unset( string $key ): void {
		unset($this->attributes[ $key ], $this->relations[ $key ]);
	}

	/**
	 * Convert model to array with casting.
	 *
	 * @return array
	 */
	public function toArray(): array {
		$data = [];

		foreach ( $this->attributes as $key => $value ) {
			$data[ $key ] = $this->castValue($key, $value);
		}

		foreach ( $this->relations as $key => $relation ) {
			if ( is_array($relation) || $relation instanceof Collection ) {
				$data[ $key ] = is_callable([ $relation, 'toArray' ]) ? $relation->toArray() : $relation;
			} elseif ( is_object($relation) && method_exists($relation, 'toArray') ) {
				$data[ $key ] = $relation->toArray();
			} else {
				$data[ $key ] = $relation;
			}
		}

		return $data;
	}

	/**
	 * Convert model to JSON string.
	 */
	public function toJson(): string {
		return wp_json_encode($this->toArray());
	}

	/**
	 * Check if attribute is dirty (changed).
	 */
	public function isDirty( string $key ): bool {
		return ! array_key_exists($key, $this->original) || $this->original[ $key ] !== ( $this->attributes[ $key ] ?? null );
	}

	/**
	 * Get all dirty attributes.
	 */
	public function getDirty(): array {
		$dirty = [];
		foreach ( $this->attributes as $key => $value ) {
			if ( $this->isDirty($key) ) {
				$dirty[ $key ] = $value;
			}
		}
		return $dirty;
	}
}
