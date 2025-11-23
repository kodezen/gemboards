<?php

namespace ZenBoards\Entities;

use ZenBoards\Classes\AbstractEntity;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Collections\TaskChecklistCollection;

class TaskChecklistGroup extends AbstractEntity {

	protected string $table = 'zenboards_task_checklist_groups';
	protected string $object_type = 'task_checklist_group';

	protected array $data = [
		'task_id'    => 0,
		'label'      => '',
		'created_at' => '',
		'updated_at' => '',
	];

	protected array $checklists = [];
	protected bool $read_checklists = false;

	public function get_task_id( string $context = 'view' ): int {
		return (int) $this->get_prop( 'task_id', $context );
	}

	public function get_label( string $context = 'view' ): string {
		return $this->get_prop( 'label', $context );
	}

	public function get_date_created_at( string $context = 'view' ): string {
		return $this->get_prop( 'created_at', $context );
	}

	public function get_date_updated_at( string $context = 'view' ): string {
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
					]
				]
			] ) )->get_results();

			$this->checklists      = $checklists;
			$this->read_checklists = true;
		} catch ( ZenboardsInvalidArgumentException $e ) {
			error_log( $e->getMessage() );
		}
	}

	public function set_task_id( int $value ) {
		$this->set_prop( 'task_id', $value );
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
