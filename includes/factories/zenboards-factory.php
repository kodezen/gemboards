<?php

namespace ZenBoards\factories;

use Faker\Factory;
use Faker\Generator;
use stdClass;
use ZenBoards\Classes\AbstractEntity;
use ZenBoards\ZenboardsCLI;

if ( ! class_exists( Factory::class ) ) {
	require_once ZENBOARDS_ROOT_DIR_PATH . '/vendor/autoload.php';
}

abstract class ZenboardsFactory {

	protected Generator $faker;
	protected string $table;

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
	 * @param int $count
	 *
	 * @return AbstractEntity[]
	 */
	public function create( int $count = 1 ): array {
		global $zenboards_generating;

		$objects = [];
		for ( $i = 0; $i < $count; $i ++ ) {
			$objects[] = $this->create_object();
			if ( $zenboards_generating ) {
				ZenboardsCLI::$progress->tick();
			}
		}

		return $objects;
	}

	/**
	 * @return AbstractEntity|stdClass
	 */
	abstract protected function create_object();
}
