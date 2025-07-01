<?php

namespace ZenBoards\Orm;

use ZenBoards\Classes\Exception\ZenboardsException;

if (! defined('ABSPATH')) {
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
	 * Optional single schema class for casting.
	 *
	 * @var string|null
	 */
	protected ?string $castSchema = null;

	/**
	 * Optional schema map for casting based on prefix (alias).
	 *
	 * @var array<string, string>|null
	 */
	protected ?array $schemaMap = null;

	/**
	 * Constructor.
	 *
	 * @param array $items Array of Model instances or arrays.
	 */
	public function __construct(array $items = []) {
		$this->items = $items;
	}

	/**
	 * Apply a single schema to all models.
	 *
	 * @param string $schemaClass
	 * @return self
	 * @throws ZenboardsException
	 */
	public function withSchema(string $schemaClass): self {
		if (!class_exists($schemaClass) || !property_exists($schemaClass, 'casts')) {
			throw new ZenboardsException("Invalid schema class {$schemaClass}");
		}
		$this->castSchema = $schemaClass;
		$this->schemaMap = null;
		return $this;
	}

	/**
	 * Apply multiple schemas using a prefix-based schema map.
	 *
	 * @param array $map [prefix => SchemaClass]
	 * @return self
	 * @throws ZenboardsException
	 */
	public function withSchemaMap(array $map): self {
		foreach ($map as $prefix => $schemaClass) {
			if (!class_exists($schemaClass) || !property_exists($schemaClass, 'casts')) {
				throw new ZenboardsException("Invalid schema class for prefix '{$prefix}'");
			}
		}
		$this->castSchema = null;
		$this->schemaMap = $map;
		return $this;
	}

	/**
	 * Map each item with callback and return new Collection.
	 *
	 * @param callable $callback
	 * @return static
	 */
	public function map(callable $callback): self {
		return new static(array_map($callback, $this->items));
	}

	/**
	 * Execute callback for each item; returns self.
	 *
	 * @param callable $callback
	 * @return $this
	 */
	public function each(callable $callback): self {
		foreach ($this->items as $item) {
			$callback($item);
		}
		return $this;
	}

	/**
	 * Filter items and return new Collection.
	 *
	 * @param callable $callback
	 * @return static
	 */
	public function filter(callable $callback): self {
		return new static(array_filter($this->items, $callback));
	}

    /**
     * Pluck a single column from each item in the collection.
     *
     * @param string $key
     * @return array
     */
    public function pluck(string $key): array {
        return array_map(function ($item) use ($key) {
            if ($item instanceof Model) {
                return $item->$key ?? null;
            }
            if (is_array($item)) {
                return $item[$key] ?? null;
            }
            return null;
        }, $this->items);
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
	 * Convert all items to arrays with optional schema casting.
	 *
	 * @return array
	 */
	public function toArray(): array {
		return array_map(function ($item) {
			if ($item instanceof Model) {
				$item = clone $item;
				if ($this->schemaMap) {
					$item->withSchemaMap($this->schemaMap);
				} elseif ($this->castSchema) {
					$item->withSchema($this->castSchema);
				}
				return $item->toArray();
			}
			return $item;
		}, $this->items);
	}

	/**
	 * Convert collection to JSON.
	 *
	 * @return string
	 */
	public function toJson(): string {
		return wp_json_encode($this->toArray());
	}

	/**
	 * Get iterator.
	 *
	 * @return \ArrayIterator
	 */
	public function getIterator(): \ArrayIterator {
		return new \ArrayIterator($this->items);
	}

	/**
	 * Count items.
	 *
	 * @return int
	 */
	public function count(): int {
		return count($this->items);
	}
}
