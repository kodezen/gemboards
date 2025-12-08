<?php

namespace ZenBoards\factories;

use ZenBoards\Classes\AbstractEntity;
use ZenBoards\ZenboardsCLI;

trait HasCliProgressbar {

	/**
	 * @param int $count
	 *
	 * @return AbstractEntity[]
	 */
	public function create( int $count = 1 ): array {
		global $zenboards_generating;

		$objects = [];
		for ( $i = 0; $i < $count; $i ++ ) {
			/** @var ZenboardsFactory $this */
			$objects[] = $this->create_object();
			if ( $zenboards_generating ) {
				ZenboardsCLI::$progress->tick();
			}
		}

		return $objects;
	}

}
