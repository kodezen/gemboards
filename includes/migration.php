<?php

namespace GemBoards;

use GemBoards\Entities\Role;
use GemBoards\Settings\Base;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Migration {

	public static function run_migration( $gemboards_version ) {
		$self = new self();
		$self->migrate_0_1_2( $gemboards_version );
	}

	public function migrate_0_1_2( $gemboards_version ) {
		if ( version_compare( $gemboards_version, '0.1.2', '<' ) ) {
			global $wpdb;
			// phpcs:disable WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- Clearing cach through entity class's `clear_cache` method.
			$wpdb->query(
				"UPDATE {$wpdb->prefix}gemboards_roles SET `role` = 'manager' WHERE `role` = 'admin'"
			);
			// phpcs:enable
			( new Role() )->clear_cache();

			Base::save_settings();
		}
	}

}
