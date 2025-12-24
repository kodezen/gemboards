<?php

namespace ZemBoards\factories;

use ZemBoards\Classes\AbstractEntity;
use ZemBoards\ZenboardsCLI;

trait HasCliProgressbar {

	/**
	 * @param int $count
	 *
	 * @return AbstractEntity[]|AbstractEntity
	 */
	public function create( int $count = 1 ) {
		global $gemboards_generating;

		if ( 1 === $count ) {
			/** @var ZenboardsFactory $this */
			$object = $this->create_object( $this->data );

			if ( $gemboards_generating ) {
				ZenboardsCLI::$progress->tick();
			}

			return $object;
		}

		$objects = [];
		for ( $i = 0; $i < $count; $i ++ ) {
			/** @var ZenboardsFactory $this */
			$objects[] = $this->create_object( $this->data );
			if ( $gemboards_generating ) {
				ZenboardsCLI::$progress->tick();
			}
		}

		return $objects;
	}

}
