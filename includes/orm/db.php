<?php

namespace ZenBoards\Orm;

use ZenBoards\Classes\Exception\ZenboardsException;

if (! defined('ABSPATH')) {
    exit;
}

/**
 * DB ORM-style class.
 */
class DB extends AbstractDb
{

    protected ?string $from = null;
    protected ?string $alias = null;

    protected array $select = [];
    protected array $joins = [];
    protected array $whereClauses = [];
    protected array $bindings = [];

    protected ?string $groupBy = null;
    protected array $orderBy = [];
    protected ?int $limit = null;
    protected ?int $offset = null;

    protected ?array $insertData = null;
    protected ?array $updateData = null;
    protected bool $deleteFlag = false;

    protected ?int $cacheSeconds = null;
    protected ?string $cacheKey = null;
    protected string $cacheGroup = 'zc_queries';

    protected string $modelClass = Model::class;

    /**
     * Relations cache for eager loading
     *
     * @var array<string, array|Model|Collection|null>
     */
    protected array $eagerLoadRelations = [];

    /**
     * Constructor.
     *
     * @param string|null $table Table name without prefix.
     * @param string|null $alias Optional alias.
     *
     * @throws ZenboardsException
     */
    public function __construct(?string $table = null, ?string $alias = null)
    {
        parent::__construct();
        if ($table) {
            $this->from($table, $alias);
        }
    }

    /**
     * Set model class.
     *
     * @param string $modelClass
     * @return $this
     * @throws ZenboardsException
     */
    public function setModelClass(string $modelClass): self
    {
        if (! class_exists($modelClass)) {
            throw new ZenboardsException("Model class {$modelClass} does not exist.");
        }
        $this->modelClass = $modelClass;
        return $this;
    }

    /**
     * Set FROM clause.
     *
     * @param string      $table Table name without prefix.
     * @param string|null $alias Alias.
     *
     * @return $this
     * @throws ZenboardsException
     */
    public function from(string $table, ?string $alias = null): self
    {
        $this->from  = $this->table($this->sanitizeTable($table));
        $this->alias = $alias;
        if ($alias) {
            $this->from .= ' ' . $this->sanitizeAlias($alias);
        }
        return $this;
    }

    /**
     * Set select columns.
     *
     * @param array $columns
     *
     * @return $this
     * @throws ZenboardsException
     */
    public function select(array $columns): self
    {
        $this->select = [];
        foreach ($columns as $key => $value) {
            if (is_int($key)) {
                $this->select[] = $this->sanitizeColumn($value);
            } else {
                $this->select[] = $this->sanitizeColumn($key) . ' AS ' . $this->sanitizeAlias($value);
            }
        }
        return $this;
    }

    /**
     * Add join clause.
     *
     * @param string      $table
     * @param string|null $alias
     * @param string      $on
     * @param string      $type
     *
     * @return $this
     * @throws ZenboardsException
     */
    public function join(string $table, ?string $alias, string $on, string $type = 'INNER'): self
    {
        $allowedTypes = ['INNER', 'LEFT', 'RIGHT', 'FULL OUTER', 'CROSS'];
        $type         = strtoupper($type);
        if (! in_array($type, $allowedTypes, true)) {
            throw new ZenboardsException("Invalid JOIN type: {$type}");
        }

        $tableSql = $this->table($this->sanitizeTable($table));
        if ($alias) {
            $tableSql .= ' ' . $this->sanitizeAlias($alias);
        }

        if (! preg_match('/^\s*([a-zA-Z_][\w.]+)\s*(=|!=|<|>|<=|>=)\s*([a-zA-Z_][\w.]+)\s*$/', $on)) {
            throw new ZenboardsException('Unsafe ON clause.');
        }

        $this->joins[] = "{$type} JOIN {$tableSql} ON {$on}";

        return $this;
    }

    public function innerJoin(string $table, ?string $alias, string $on): self
    {
        return $this->join($table, $alias, $on, 'INNER');
    }

    public function leftJoin(string $table, ?string $alias, string $on): self
    {
        return $this->join($table, $alias, $on, 'LEFT');
    }

    public function rightJoin(string $table, ?string $alias, string $on): self
    {
        return $this->join($table, $alias, $on, 'RIGHT');
    }

    public function crossJoin(string $table, ?string $alias): self
    {
        return $this->join($table, $alias, '1=1', 'CROSS');
    }

    /**
     * Where clause.
     *
     * @param string      $column
     * @param string      $operator
     * @param mixed       $value
     * @param string|null $placeholder
     *
     * @return $this
     * @throws ZenboardsException
     */
    public function where(string $column, string $operator = '=', $value = null, ?string $placeholder = null): self
    {
        return $this->addWhere('AND', $column, $operator, $value, $placeholder);
    }

    public function orWhere(string $column, string $operator = '=', $value = null, ?string $placeholder = null): self
    {
        return $this->addWhere('OR', $column, $operator, $value, $placeholder);
    }

    public function whereGroup(callable $cb): self
    {
        return $this->addGroup('AND', $cb);
    }

    public function orWhereGroup(callable $cb): self
    {
        return $this->addGroup('OR', $cb);
    }

    protected function addGroup(string $relation, callable $cb): self
    {
        $subQuery = new static();
        $cb($subQuery);
        [$groupSql, $bindings] = $subQuery->buildWhere();
        $groupSql = trim($groupSql);
        if ($groupSql) {
            $groupSql = preg_replace('/^WHERE\s+/i', '', $groupSql);
            $this->whereClauses[] = [
                'relation' => $relation,
                'query'    => '(' . $groupSql . ')',
                'binding'  => $bindings,
            ];
        }
        return $this;
    }

    protected function addWhere(string $relation, string $column, string $operator, $value, ?string $placeholder = null): self
    {
        $allowedOperators = ['=', '!=', '<>', '<', '>', '<=', '>=', 'LIKE', 'NOT LIKE'];

        // If 2nd param is not a valid operator, shift parameters like Laravel does
        if (!in_array($operator, $allowedOperators, true) && $value === null) {
            $value = $operator;
            $operator = '=';
        }

        $column = $this->sanitizeColumn($column);
        $placeholder = $this->getPlaceholder($value, $placeholder);

        $this->whereClauses[] = [
            'relation' => $relation,
            'query'    => "{$column} {$operator} {$placeholder}",
            'binding'  => $value,
        ];

        return $this;
    }
    public function whereIn(string $column, array $values, ?string $placeholder = null): self
    {
        if (empty($values)) {
            return $this;
        }
        $column       = $this->sanitizeColumn($column);
        $placeholders = implode(', ', array_fill(0, count($values), $this->getPlaceholder(reset($values), $placeholder)));
        $this->whereClauses[] = [
            'relation' => 'AND',
            'query'    => "{$column} IN ({$placeholders})",
            'binding'  => $values,
        ];
        return $this;
    }

    public function whereNotIn(string $column, array $values, ?string $placeholder = null): self
    {
        if (empty($values)) {
            return $this;
        }
        $column       = $this->sanitizeColumn($column);
        $placeholders = implode(', ', array_fill(0, count($values), $this->getPlaceholder(reset($values), $placeholder)));
        $this->whereClauses[] = [
            'relation' => 'AND',
            'query'    => "{$column} NOT IN ({$placeholders})",
            'binding'  => $values,
        ];
        return $this;
    }

    public function whereNull(string $column): self
    {
        $column = $this->sanitizeColumn($column);
        $this->whereClauses[] = [
            'relation' => 'AND',
            'query'    => "{$column} IS NULL",
            'binding'  => [],
        ];
        return $this;
    }

    public function whereNotNull(string $column): self
    {
        $column = $this->sanitizeColumn($column);
        $this->whereClauses[] = [
            'relation' => 'AND',
            'query'    => "{$column} IS NOT NULL",
            'binding'  => [],
        ];
        return $this;
    }

    public function orderBy(string $column, string $direction = 'ASC'): self
    {
        $direction = strtoupper($direction);
        if (! in_array($direction, ['ASC', 'DESC'], true)) {
            throw new ZenboardsException("Invalid direction: {$direction}");
        }
        $column = $this->sanitizeColumn($column);
        $this->orderBy[] = "{$column} {$direction}";
        return $this;
    }

    public function latest(string $column = 'created_at'): self
    {
        return $this->orderBy($column, 'DESC');
    }

    public function oldest(string $column = 'created_at'): self
    {
        return $this->orderBy($column, 'ASC');
    }

    public function limit(int $limit): self
    {
        $this->limit = $limit;
        return $this;
    }

    public function offset(int $offset): self
    {
        $this->offset = $offset;
        return $this;
    }

    public function cache(int $seconds = 3600, ?string $key = null): self
    {
        $this->cacheSeconds = $seconds;
        $this->cacheKey     = $key;
        return $this;
    }

    protected function buildWhere(): array
    {
        if (empty($this->whereClauses)) {
            return ['', []];
        }

        $sqlParts = [];
        $bindings = [];

        foreach ($this->whereClauses as $i => $clause) {
            $prefix = $i === 0 ? '' : $clause['relation'] . ' ';
            $sqlParts[] = $prefix . $clause['query'];

            if (is_array($clause['binding'])) {
                $bindings = array_merge($bindings, $clause['binding']);
            } elseif ($clause['binding'] !== null) {
                $bindings[] = $clause['binding'];
            }
        }

        return ['WHERE ' . implode(' ', $sqlParts), $bindings];
    }

    protected function getSelect(): string
    {
        if (empty($this->select)) {
            return 'SELECT * FROM ' . $this->from;
        }

        return 'SELECT ' . implode(', ', $this->select) . ' FROM ' . $this->from;
    }

    protected function getJoin(): string
    {
        if (empty($this->joins)) {
            return '';
        }

        return ' ' . implode(' ', $this->joins);
    }

    protected function getExtra(): string
    {
        $sql = '';

        if ($this->groupBy !== null) {
            $sql .= " GROUP BY {$this->groupBy}";
        }

        if (! empty($this->orderBy)) {
            $sql .= ' ORDER BY ' . implode(', ', $this->orderBy);
        }

        if ($this->limit !== null) {
            $sql .= " LIMIT {$this->limit}";
        }

        if ($this->offset !== null) {
            $sql .= " OFFSET {$this->offset}";
        }

        return $sql;
    }

    public function get(): Collection
    {
        $results = $this->results(
            function ($sql, $bindings) {
                return $this->wpdb->get_results($this->wpdb->prepare($sql, ...$bindings), ARRAY_A) ?? [];
            },
            'get'
        );

        $models = array_map(
            function ($attributes) {
                $class = $this->modelClass;
                return new $class($attributes);
            },
            $results
        );

        // Eager load relations if any
        if (! empty($this->eagerLoadRelations)) {
            $this->loadEagerRelations($models);
        }

        return new Collection($models);
    }

    public function first(): ?Model
    {
        $results = $this->limit(1)->results(
            function ($sql, $bindings) {
                return $this->wpdb->get_results($this->wpdb->prepare($sql, ...$bindings), ARRAY_A) ?? [];
            },
            'first'
        );

        if (empty($results)) {
            return null;
        }

        $class = $this->modelClass;

        $model = new $class($results[0]);

        // Eager load relations if any
        if (! empty($this->eagerLoadRelations)) {
            $this->loadEagerRelations([$model]);
        }

        return $model;
    }

    public function findOrFail($id): Model
    {
        $key = is_array($id) ? array_key_first($id) : null;
        $value = is_array($id) ? $id[$key] : $id;
        $primaryKey = $key ?? (property_exists($this->modelClass, 'primaryKey') ? $this->modelClass::$primaryKey : null);

        $model = $this
            ->where($primaryKey ?? 'id', '=', $value)
            ->first();

        if (! $model && $primaryKey !== 'ID') {
            $model = $this->where('ID', '=', $value)->first();
        }

        if (! $model) {
            throw new ZenboardsException("Record not found for primary key: {$value}");
        }

        return $model;
    }

    public function firstOrNew(array $attributes = []): Model
    {
        $model = $this->first();

        if ($model === null) {
            $class = $this->modelClass;

            return new $class($attributes);
        }

        return $model;
    }

    public function firstOrCreate(array $attributes = []): Model
    {
        $model = $this->first();

        if (! $model) {
            $id = $this->insert($attributes);
            if (! $id) {
                throw new ZenboardsException('Failed to create record.');
            }
            $class = $this->modelClass;
            $primaryKey = array_key_first($attributes) ?? 'id';
            return new $class(array_merge($attributes, [$primaryKey => $id]));
        }

        return $model;
    }

    public function updateOrCreate(array $search, array $update): Model
    {
        $model = $this->whereGroup(function ($q) use ($search) {
            foreach ($search as $col => $val) {
                $q->where($col, '=', $val);
            }
        })->first();

        $primaryKey = array_key_first($search) ?? 'id';

        if (! $model) {
            $data = array_merge($search, $update);
            $id = $this->insert($data);
            if (! $id) {
                throw new ZenboardsException('Failed to create record.');
            }
            $class = $this->modelClass;
            return new $class(array_merge($data, [$primaryKey => $id]));
        }

        $keyToUse = $primaryKey ?? 'ID';
        $updated = $this->where($keyToUse, '=', $model->{$keyToUse})->update($update);

        if (! $updated) {
            throw new ZenboardsException('Failed to update record.');
        }

        return $this->where($keyToUse, '=', $model->{$keyToUse})->first();
    }

    public function insert(array $data): ?int
    {
        if (empty($this->from)) {
            throw new ZenboardsException('Missing FROM clause.');
        }

        $inserted = $this->wpdb->insert($this->from, $data);

        $this->debug();

        if ($inserted === false) {
            return null;
        }

        return absint($this->wpdb->insert_id);
    }

    public function update(array $data): bool
    {
        if (empty($this->from)) {
            throw new ZenboardsException('Missing FROM clause.');
        }

        $setParts    = [];
        $setBindings = [];

        foreach ($data as $col => $val) {
            $col          = $this->sanitizeColumn($col);
            $setParts[]   = "{$col} = " . $this->getPlaceholder($val);
            $setBindings[] = $val;
        }

        $sql = "UPDATE {$this->from}";

        if (! empty($this->joins)) {
            $sql .= ' ' . implode(' ', $this->joins);
        }

        [$whereSql, $whereBindings] = $this->buildWhere();

        $sql .= ' SET ' . implode(', ', $setParts) . ' ' . $whereSql;

        $this->debug();

        return $this->wpdb->query($this->wpdb->prepare($sql, ...array_merge($setBindings, $whereBindings))) !== false;
    }

    public function delete(): bool
    {
        if (empty($this->from)) {
            throw new ZenboardsException('Missing FROM clause.');
        }

        $sql = "DELETE FROM {$this->from}";

        if (! empty($this->joins)) {
            $sql .= ' ' . implode(' ', $this->joins);
        }

        [$whereSql, $bindings] = $this->buildWhere();

        $sql .= ' ' . $whereSql;

        $this->debug();

        return $this->wpdb->query($this->wpdb->prepare($sql, ...$bindings)) !== false;
    }

    public function paginate(int $page = 1, int $perPage = 15): array
    {
        $total   = $this->count();
        $page    = max(1, $page);
        $perPage = max(1, $perPage);
        $pages   = (int) ceil($total / $perPage);
        $offset  = ($page - 1) * $perPage;

        $records = $total > 0 ? $this->offset($offset)->limit($perPage)->get() : new Collection();

        return [
            'total'    => $total,
            'pages'    => $pages,
            'page'     => $page,
            'per_page' => $perPage,
            'records'  => $records,
        ];
    }

    public function count(): int
    {
        $clone = clone $this;

        $clone->select     = [];
        $clone->groupBy    = null;
        $clone->orderBy    = [];
        $clone->limit      = null;
        $clone->offset     = null;
        $clone->deleteFlag = false;
        $clone->insertData = null;
        $clone->updateData = null;

        $clone->select[] = 'COUNT(*)';

        return $clone->results(
            function ($sql, $bindings) use ($clone) {
                return absint($clone->wpdb->get_var($clone->wpdb->prepare($sql, ...$bindings)));
            },
            'count'
        );
    }

    protected function results(callable $callback, string $cacheKeyPrefix)
    {
        $sql      = $this->getSelect();
        $sql     .= $this->getJoin();

        [$whereSql, $bindings] = $this->buildWhere();

        $sql .= ' ' . $whereSql;

        $sql .= $this->getExtra();

        if ($this->cacheSeconds !== null) {
            $key    = $cacheKeyPrefix . $this->generateCacheKey($sql, $bindings);
            $cached = wp_cache_get($key, $this->cacheGroup);

            if ($cached !== false) {
                return $cached;
            }
        }

        $result = $callback($sql, $bindings);

        $this->debug();

        if ($this->cacheSeconds !== null) {
            wp_cache_set($key, $result, $this->cacheGroup, $this->cacheSeconds);
        }

        return $result;
    }

    protected function generateCacheKey(string $sql, array $bindings, string $prefix = ''): string
    {
        ksort($bindings);
        return implode('_', ['ar', $prefix, md5($sql . serialize($bindings))]);
    }

    protected function sanitizeTable(string $table): string
    {
        if (! preg_match('/^[a-zA-Z_][a-zA-Z0-9_]*$/', $table)) {
            throw new ZenboardsException("Invalid table name: {$table}");
        }
        return $table;
    }

    protected function sanitizeAlias(string $alias): string
    {
        if (! preg_match('/^[a-zA-Z_][a-zA-Z0-9_]*$/', $alias)) {
            throw new ZenboardsException("Invalid alias: {$alias}");
        }
        return $alias;
    }

    protected function sanitizeColumn(string $column): string
    {
        if (preg_match('/^([a-zA-Z_][a-zA-Z0-9_]*\.)?[a-zA-Z_][a-zA-Z0-9_]*$/', $column)) {
            return $column;
        }
        throw new ZenboardsException("Invalid column name: {$column}");
    }

    protected function getPlaceholder($value, ?string $placeholder = null): string
    {
        if ($placeholder !== null) {
            if (in_array($placeholder, ['%d', '%f', '%s'], true)) {
                return $placeholder;
            }
            throw new ZenboardsException("Invalid placeholder: {$placeholder}");
        }
        if (is_int($value)) {
            return '%d';
        }
        if (is_float($value)) {
            return '%f';
        }
        return '%s';
    }

    protected function debug(): void
    {
        if ($this->wpdb->last_error && defined('WP_DEBUG') && WP_DEBUG && current_user_can('manage_options')) {
            throw new ZenboardsException('Database error: ' . $this->wpdb->last_error);
        }
    }

    // ------------------------
    // RELATIONSHIPS
    // ------------------------

    /**
     * One-to-one relationship.
     *
     * @param string      $relatedModelClass Related model class name.
     * @param string|null $foreignKey        Foreign key on related model.
     * @param string|null $localKey          Local primary key.
     *
     * @return Model|null
     * @throws ZenboardsException
     */
    public function hasOne(string $relatedModelClass, ?string $foreignKey = null, ?string $localKey = 'ID'): ?Model
    {
        if (! class_exists($relatedModelClass)) {
            throw new ZenboardsException("Related model {$relatedModelClass} does not exist.");
        }

        $foreignKey = $foreignKey ?? strtolower((new \ReflectionClass($this))->getShortName()) . '_id';
        $localKey   = $localKey ?? 'ID';

        $related = new $relatedModelClass();

        return $related->where($foreignKey, '=', $this->$localKey)->first();
    }

    /**
     * One-to-many relationship.
     *
     * @param string      $relatedModelClass Related model class name.
     * @param string|null $foreignKey        Foreign key on related model.
     * @param string|null $localKey          Local primary key.
     *
     * @return Collection<Model>
     * @throws ZenboardsException
     */
    public function hasMany(string $relatedModelClass, ?string $foreignKey = null, ?string $localKey = 'ID'): Collection
    {
        if (! class_exists($relatedModelClass)) {
            throw new ZenboardsException("Related model {$relatedModelClass} does not exist.");
        }

        $foreignKey = $foreignKey ?? strtolower((new \ReflectionClass($this))->getShortName()) . '_id';
        $localKey   = $localKey ?? 'ID';

        $related = new $relatedModelClass();

        return $related->where($foreignKey, '=', $this->$localKey)->get();
    }

    /**
     * Belongs to relationship.
     *
     * @param string      $relatedModelClass Related model class name.
     * @param string|null $foreignKey        Foreign key on this model.
     * @param string|null $ownerKey          Primary key on related model.
     *
     * @return Model|null
     * @throws ZenboardsException
     */
    public function belongsTo(string $relatedModelClass, ?string $foreignKey = null, ?string $ownerKey = 'ID'): ?Model
    {
        if (! class_exists($relatedModelClass)) {
            throw new ZenboardsException("Related model {$relatedModelClass} does not exist.");
        }

        $foreignKey = $foreignKey ?? strtolower((new \ReflectionClass($relatedModelClass))->getShortName()) . '_id';
        $ownerKey   = $ownerKey ?? 'ID';

        $related = new $relatedModelClass();

        return $related->where($ownerKey, '=', $this->$foreignKey)->first();
    }

    /**
     * Many-to-many relationship.
     *
     * @param string      $relatedModelClass Related model class.
     * @param string      $pivotTable        Pivot table name.
     * @param string|null $foreignPivotKey   Foreign key on pivot for this model.
     * @param string|null $relatedPivotKey   Foreign key on pivot for related model.
     * @param string|null $localKey          Primary key on this model.
     * @param string|null $relatedKey        Primary key on related model.
     *
     * @return Collection<Model>
     * @throws ZenboardsException
     */
    public function belongsToMany(
        string $relatedModelClass,
        string $pivotTable,
        ?string $foreignPivotKey = null,
        ?string $relatedPivotKey = null,
        ?string $localKey = 'ID',
        ?string $relatedKey = 'ID'
    ): Collection {
        if (! class_exists($relatedModelClass)) {
            throw new ZenboardsException("Related model {$relatedModelClass} does not exist.");
        }

        $foreignPivotKey = $foreignPivotKey ?? strtolower((new \ReflectionClass($this))->getShortName()) . '_id';
        $relatedPivotKey = $relatedPivotKey ?? strtolower((new \ReflectionClass($relatedModelClass))->getShortName()) . '_id';

        $localKey    = $localKey ?? 'ID';
        $relatedKey  = $relatedKey ?? 'ID';

        // Build pivot query to get related IDs
        $pivotQuery = new self($pivotTable);

        $pivotRows = $pivotQuery
            ->select([$relatedPivotKey])
            ->where($foreignPivotKey, '=', $this->$localKey)
            ->get()
            ->toArray();

        $relatedIds = array_map(
            static function ($row) use ($relatedPivotKey) {
                return $row[$relatedPivotKey] ?? null;
            },
            $pivotRows
        );

        $relatedIds = array_filter($relatedIds);

        if (empty($relatedIds)) {
            return new Collection();
        }

        $related = new $relatedModelClass();

        return $related->whereIn($relatedKey, $relatedIds)->get();
    }

    /**
     * Eager load relations on array of models.
     *
     * @param array $models Array of Model instances.
     *
     * @return void
     * @throws ZenboardsException
     */
    protected function loadEagerRelations(array &$models): void
    {
        foreach ($this->eagerLoadRelations as $relationName) {
            if (empty($models)) {
                return;
            }

            $firstModel = reset($models);

            if (! method_exists($firstModel, $relationName)) {
                throw new ZenboardsException("Relation {$relationName} does not exist on model.");
            }

            $relatedModels = [];

            foreach ($models as $model) {
                $related = $model->$relationName;

                if ($related instanceof Collection) {
                    $relatedModels = array_merge($relatedModels, $related->all());
                } elseif ($related instanceof Model) {
                    $relatedModels[] = $related;
                }
            }

            // Assign related data back to each model's relations cache
            foreach ($models as $model) {
                $model->relations[$relationName] = $model->$relationName;
            }
        }
    }

    /**
     * Specify relations to eager load.
     *
     * @param array|string $relations
     *
     * @return $this
     */
    public function with($relations): self
    {
        if (is_string($relations)) {
            $relations = [$relations];
        }
        $this->eagerLoadRelations = $relations;
        return $this;
    }
}
