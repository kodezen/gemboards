<?php

namespace ZenBoards\factories;

use ZenBoards\Classes\AbstractEntity;
use ZenBoards\Entities\Folder;

class FolderFactory extends ZenboardsFactory {

	use HasCliProgressbar;

	protected array $project_ids = [];

	public function with_projects( array $project_ids ): FolderFactory {
		$this->project_ids = $project_ids;

		return $this;
	}

	protected function create_object(): AbstractEntity {
		$folder = new Folder();
		$folder->set_title( $this->faker->sentence( 1 ) );
		if ( empty( $this->project_ids ) ) {
			$project = ProjectFactory::init()->create();
			$project = reset( $project );
			if ( ! $project ) {
				// incomplete board!
				return $folder;
			}
			$folder->set_project_id( $project->get_id() );
		} else {
			$folder->set_project_id( $this->project_ids[ array_rand( $this->project_ids ) ] );
		}
		$folder->save();

		return $folder;
	}
}
