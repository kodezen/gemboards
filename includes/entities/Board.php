<?php

namespace ZenBoards\Entities;

use ZenBoards\Classes\AbstractEntity;
use ZenBoards\Classes\Datetime;
use ZenBoards\Utils\Helper;

class Board extends AbstractEntity {

	protected string $table = 'wp_zenboards_boards';
	protected string $object_type = 'board';

	protected array $data = [
		'project_id'   => 0,
		'folder_id'    => 0,
		'board_type'   => 'kanban',
		'board_status' => 'active',
		'title'        => '',
		'icon_color'   => null,
		'is_private'   => false,
		'owner_id'     => 0,
		'created_at'   => '',
		'updated_at'   => '',
	];

	public function get_project_id( string $context = 'view' ): int {
		return (int) $this->get_prop( 'project_id', $context );
	}

	public function get_folder_id( string $context = 'view' ): int {
		return (int) $this->get_prop( 'folder_id', $context );
	}

	public function get_board_type( string $context = 'view' ): string {
		return $this->get_prop( 'board_type', $context );
	}

	public function get_board_status( string $context = 'view' ): string {
		return $this->get_prop( 'board_status', $context );
	}

	public function get_title( string $context = 'view' ): string {
		return $this->get_prop( 'title', $context );
	}

	public function get_icon_color( string $context = 'view' ): ?string {
		return $this->get_prop( 'icon_color', $context );
	}

	protected function get_is_private( string $context = 'view' ): bool {
		return Helper::string_to_bool( $this->get_prop( 'is_private', $context ) );
	}

	public function is_private( string $context = 'view' ): bool {
		return Helper::string_to_bool( $this->get_prop( 'is_private', $context ) );
	}

	public function get_owner_id( string $context = 'view' ): int {
		return (int) $this->get_prop( 'owner_id', $context );
	}

	/**
	 * @param string $context
	 *
	 * @return Datetime|null
	 */
	public function get_date_created_at( string $context = 'view' ) {
		return $this->get_prop( 'created_at', $context );
	}

	public function get_date_updated_at( string $context = 'view' ) {
		return $this->get_prop( 'updated_at', $context );
	}

	public function set_project_id( $value ) {
		$this->set_prop( 'project_id', absint( $value ) );
	}

	public function set_folder_id( $value ) {
		$this->set_prop( 'folder_id', absint( $value ) );
	}

	public function set_board_type( string $value ) {
		$this->set_prop( 'board_type', $value );
	}

	public function set_board_status( string $value ) {
		$this->set_prop( 'board_status', $value );
	}

	public function set_title( string $value ) {
		$this->set_prop( 'title', $value );
	}

	public function set_icon_color( ?string $value ) {
		$this->set_prop( 'icon_color', $value );
	}

	public function set_owner_id( int $value ) {
		$this->set_prop( 'owner_id', $value );
	}

	public function set_is_private( $value ) {
		$this->set_prop( 'is_private', Helper::string_to_bool( $value ) );
	}

}
