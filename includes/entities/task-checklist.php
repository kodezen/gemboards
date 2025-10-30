<?php

namespace ZenBoards\Entities;

use ZenBoards\Classes\AbstractEntity;

class TaskChecklist extends AbstractEntity {

	protected string $table = 'zenboards_task_checklists';
	protected string $object_type = 'task_checklist';

	protected array $data = [
		'task_id'    => 0,
		'label'      => '',
		'is_checked' => false,
		'sort_order' => 1,
		'created_at' => '',
		'updated_at' => '',
	];

	public function get_task_id( string $context = 'view' ): int {
		return (int) $this->get_prop( 'task_id', $context );
	}

	public function get_label( string $context = 'view' ): string {
		return $this->get_prop( 'label', $context );
	}

	protected function get_is_checked( string $context = 'view' ): bool {
		return (bool) $this->get_prop( 'is_checked', $context );
	}

	public function is_checked( string $context = 'view' ): bool {
		return (bool) $this->get_prop( 'is_checked', $context );
	}

	public function get_sort_order( string $context = 'view' ): int {
		return (int) $this->get_prop( 'sort_order', $context );
	}

	public function get_date_created_at( string $context = 'view' ): string {
		return $this->get_prop( 'created_at', $context );
	}

	public function get_date_updated_at( string $context = 'view' ): string {
		return $this->get_prop( 'updated_at', $context );
	}

	public function set_task_id( int $value ) {
		$this->set_prop( 'task_id', $value );
	}

	public function set_label( $value ) {
		$this->set_prop( 'label', $value );
	}

	public function set_is_checked( bool $value ) {
		$this->set_prop( 'is_checked', $value );
	}

	public function set_sort_order( int $value ) {
		$this->set_prop( 'sort_order', $value );
	}

	public function set_created_at( string $value ) {
		$this->set_prop( 'created_at', $value );
	}

	public function set_updated_at( $value ) {
		$this->set_prop( 'updated_at', $value );
	}
}
