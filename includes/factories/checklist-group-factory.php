<?php

namespace ZenBoards\factories;

use ZenBoards\Entities\TaskChecklistGroup;

class ChecklistGroupFactory extends ZenboardsFactory {

	protected function create_object( array $data ): TaskChecklistGroup {
		$checklist_group = new TaskChecklistGroup();
		$checklist_group->set_card_id( $data['card_id'] ?? 0 );
		$checklist_group->set_label( $this->faker->realText( 10 ) );
		$checklist_group->save();

		return $checklist_group;
	}
}
