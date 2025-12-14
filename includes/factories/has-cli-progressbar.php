<?php

namespace ZenBoards\factories;

use ZenBoards\Classes\AbstractEntity;
use ZenBoards\ZenboardsCLI;

trait HasCliProgressbar {

	/**
	 * @param int $count
	 *
	 * @return AbstractEntity[]|AbstractEntity
	 */
	public function create( int $count = 1 ) {
		global $zenboards_generating;

		if ( 1 === $count ) {
			/** @var ZenboardsFactory $this */
			$object = $this->create_object( $this->data );

			if ( $zenboards_generating ) {
				ZenboardsCLI::$progress->tick();
			}

			return $object;
		}

		$objects = [];
		for ( $i = 0; $i < $count; $i ++ ) {
			/** @var ZenboardsFactory $this */
			$objects[] = $this->create_object( $this->data );
			if ( $zenboards_generating ) {
				ZenboardsCLI::$progress->tick();
			}
		}

		return $objects;
	}

}
