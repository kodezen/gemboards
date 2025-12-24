<?php

namespace ZemBoards\factories;

use ZemBoards\Classes\AbstractEntity;
use ZemBoards\Entities\Folder;

class FolderFactory extends ZenboardsFactory {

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
