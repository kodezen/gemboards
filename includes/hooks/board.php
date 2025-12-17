<?php

namespace ZenBoards\hooks;

class Board {

	public static function init() {
		$self    = new self();
		$objects = [
			'card',
			'assignee',
		];
		foreach ( $objects as $object_type ) {
			add_action( "zenboards/$object_type/after/object_save", [ $self, 'clear_cache' ] );
			add_action( "zenboards/$object_type/deleted", [ $self, 'clear_cache' ] );
		}

		add_action( "zenboards/sprint/after/object_save", [ $self, 'clear_cache_sprints' ] );
		add_action( "zenboards/sprint/deleted", [ $self, 'clear_cache_sprints' ] );

		add_action( "zenboards/task_checklist_group/after/object_save", [ $self, 'clear_cache_checklist_group' ] );
		add_action( "zenboards/task_checklist_group/deleted", [ $self, 'clear_cache_checklist_group' ] );

		add_action( "zenboards/task_checklist/after/object_save", [ $self, 'clear_cache_checklist' ] );
		add_action( "zenboards/task_checklist/deleted", [ $self, 'clear_cache_checklist' ] );
	}

	public function clear_cache() {
		wp_cache_flush_group( 'zenboards_single_board_api' );
	}

	public function clear_cache_sprints() {
		wp_cache_flush_group( 'zenboards_pro_sprints' );
	}

	public function clear_cache_checklist_group() {
		wp_cache_flush_group( 'zenboards_task_checklist_groups' );
	}

	public function clear_cache_checklist() {
		wp_cache_flush_group( 'zenboards_task_checklists' );
	}

}
