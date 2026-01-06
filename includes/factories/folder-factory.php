<?php

namespace GemBoards\factories;

use GemBoards\Classes\AbstractEntity;
use GemBoards\Entities\Folder;

class FolderFactory extends GemboardsFactory {

	use HasCliProgressbar;

	protected function create_object( array $data ): AbstractEntity {
		$folder = new Folder();
		$folder->set_title( $this->faker->sentence( 1 ) );
		if ( isset( $data['project_id'] ) ) {
			$folder->set_project_id( $data['project_id'] );
		} else {
			$folder->set_project_id( 0 );
		}
		$folder->save();

		return $folder;
	}
}
