<?php

namespace ZenBoards\factories;

use ZenBoards\Entities\TaskChecklist;
use ZenBoards\Utils\Helper;

class ChecklistFactory extends ZenboardsFactory {

	protected int $checklist_group_id = 0;
	protected int $card_id = 0;

	public function with_checklist_group( int $checklist_group_id ): ChecklistFactory {
		$this->checklist_group_id = $checklist_group_id;

		return $this;
	}

	public function with_card( int $card_id ): ChecklistFactory {
		$this->card_id = $card_id;

		return $this;
	}

	/**
	 * @inheritDoc
	 */
	protected function create_object() {
		$checklist = new TaskChecklist();
		$checklist->set_checklist_group_id( $this->checklist_group_id );
		if ( $this->card_id ) {
			$checklist->set_card_id( $this->card_id );
		} else {
			$checklist_group = Helper::get_checklist_group( $this->checklist_group_id );
			$checklist->set_card_id( $checklist_group->get_card_id() );
		}
		$checklist->set_label( $this->faker->realText( 15 ) );
		$checklist->set_is_checked( $this->faker->boolean( 20 ) );
		$checklist->save();

		return $checklist;
	}
}
