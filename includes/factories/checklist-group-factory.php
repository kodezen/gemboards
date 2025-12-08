<?php

namespace ZenBoards\factories;

use ZenBoards\Entities\TaskChecklistGroup;

class ChecklistGroupFactory extends ZenboardsFactory {

	protected int $card_id = 0;

	public function with_card( int $card_id ) {
		$this->card_id = $card_id;

		return $this;
	}

	protected function create_object(): TaskChecklistGroup {
		$checklist_group = new TaskChecklistGroup();
		$checklist_group->set_card_id( $this->card_id );
		$checklist_group->set_label( $this->faker->realText( 10 ) );
		$checklist_group->save();

		return $checklist_group;
	}
}
