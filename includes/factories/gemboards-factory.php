<?php

namespace GemBoards\factories;

use Faker\Factory;
use Faker\Generator;
use stdClass;
use GemBoards\Classes\AbstractEntity;

if ( ! class_exists( Factory::class ) ) {
	require_once GEMBOARDS_ROOT_DIR_PATH . '/vendor/autoload.php';
}

abstract class GemboardsFactory {

	protected Generator $faker;
	protected string $table;
	protected array $data = [];

	public function __construct() {
		$this->faker = Factory::create();
	}

	/**
	 * @return static
	 */
	public static function init() {
		return new static();
	}

	/**
	 * @param array $data
	 *
	 * @return static
	 */
	public function with( array $data ) {
		$this->data = $data;
		return $this;
	}

	/**
	 * @param int $count
	 *
	 * @return AbstractEntity[]|AbstractEntity
	 */
	public function create( int $count = 1 ) {
		if ( 1 === $count ) {
			return $this->create_object( $this->data );
		}

		$objects = [];
		for ( $i = 0; $i < $count; $i ++ ) {
			$objects[] = $this->create_object( $this->data );
		}

		return $objects;
	}

	/**
	 * @return AbstractEntity|stdClass
	 */
	abstract protected function create_object( array $data );
}
