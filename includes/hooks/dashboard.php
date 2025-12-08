<?php

namespace ZenBoards\hooks;

class Dashboard {

	public static function init() {
		$self    = new self();
		$objects = [
			'column',
			'card',
			'board',
			'role',
			'assignee',
		];
		foreach ( $objects as $object_type ) {
			add_action( "zenboards/$object_type/after/object_save", [ $self, 'clear_cache' ] );
			add_action( "zenboards/$object_type/deleted", [ $self, 'clear_cache' ] );
		}
	}

	public function clear_cache() {
		wp_cache_flush_group( 'zenboards_dashboard_stats' );
	}
}
