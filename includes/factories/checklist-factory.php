<?php

namespace ZenBoards\factories;

use ZenBoards\Entities\TaskChecklist;
use ZenBoards\Utils\Helper;

class ChecklistFactory extends ZenboardsFactory {

	/**
	 * @param array $data *
	 *
	 * @inheritDoc
	 */
	protected function create_object( array $data ) {
		$checklist = new TaskChecklist();
		$checklist->set_checklist_group_id( $data['checklist_group_id'] ?? 0 );
		if ( isset( $data['card_id'] ) ) {
			$checklist->set_card_id( $data['card_id'] );
		} else if ( isset( $data['checklist_group_id'] ) ) {
			$checklist_group = Helper::get_checklist_group( $data['checklist_group_id'] );
			$checklist->set_card_id( $checklist_group->get_card_id() );
		}
		$checklist->set_label( $this->faker->realText( 15 ) );
		$checklist->set_is_checked( $this->faker->boolean( 20 ) );
		$checklist->save();

		return $checklist;
	}
}
