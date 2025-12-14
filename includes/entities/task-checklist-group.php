<?php

namespace ZenBoards\Entities;

use ZenBoards\Classes\AbstractEntity;
use ZenBoards\Classes\Datetime;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Collections\TaskChecklistCollection;
use ZenBoards\factories\ChecklistGroupFactory;
use ZenBoards\Utils\Helper;

class TaskChecklistGroup extends AbstractEntity {

	protected string $table = 'zenboards_task_checklist_groups';
	protected string $object_type = 'task_checklist_group';

	protected array $data = [
		'card_id'    => 0,
		'label'      => '',
		'created_at' => '',
		'updated_at' => '',
	];

	protected array $checklists = [];
	protected bool $read_checklists = false;

	public static function factory(): ChecklistGroupFactory {
		return ChecklistGroupFactory::init();
	}

	public function get_card_id( string $context = 'view' ): int {
		return (int) $this->get_prop( 'card_id', $context );
	}

	public function get_label( string $context = 'view' ): string {
		return $this->get_prop( 'label', $context );
	}

	/**
	 * @param string $context
	 *
	 * @return ?Datetime
	 */
	public function get_date_created_at( string $context = 'view' ): ?Datetime {
		return $this->get_prop( 'created_at', $context );
	}

	/**
	 * @param string $context
	 *
	 * @return ?Datetime
	 */
	public function get_date_updated_at( string $context = 'view' ): ?Datetime {
		return $this->get_prop( 'updated_at', $context );
	}

	/**
	 * @param bool $force_read
	 *
	 * @return TaskChecklist[]
	 */
	public function get_checklists( bool $force_read = false ): array {
		if ( ! $this->read_checklists || $force_read ) {
			$this->read_checklists();
		}

		return $this->checklists;
	}

	protected function read_checklists() {
		$this->checklists = [];

		try {
			$checklists = ( new TaskChecklistCollection( [
				'per_page' => - 1,
				'where'    => [
					[
						'key'   => 'checklist_group_id',
						'value' => $this->get_id(),
					],
				],
			] ) )->get_results();

			$this->checklists      = $checklists;
			$this->read_checklists = true;
		} catch ( ZenboardsInvalidArgumentException $e ) {
			Helper::error_log( $e->getMessage() );
		}
	}

	public function set_card_id( $value ) {
		$this->set_prop( 'card_id', absint( $value ) );
	}

	public function set_label( $value ) {
		$this->set_prop( 'label', $value );
	}

	public function set_created_at( string $value ) {
		$this->set_prop( 'created_at', $value );
	}

	public function set_updated_at( $value ) {
		$this->set_prop( 'updated_at', $value );
	}
}
