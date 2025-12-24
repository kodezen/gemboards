<?php

namespace GemBoards\factories;

use GemBoards\Entities\Project;

class ProjectFactory extends ZenboardsFactory {

	public function create_object( array $data ): Project {
		$project = new Project();
		$title   = $this->faker->sentence( 1 );
		$project->set_title( $title );
		$project->set_slug( sanitize_title( $title ) );
		$project->set_description( $this->faker->paragraphs( 2, true ) );
		$project->set_icon( strtoupper( $title[0] ) );
		$project->set_color( $this->faker->hexColor() );
		$project->save();

		return $project;
	}
}
