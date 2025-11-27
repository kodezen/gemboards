<?php

namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use ZenBoards\Settings\Base;

class Installer {

	public static function init() {
		$self = new self();
		Database::create_initial_custom_table();
		$self->add_role();
		$self->add_settings();
	}

	public function add_role() {
		$this->update_administrator_role();
		$this->add_admin_role();
	}

	private function update_administrator_role() {
		$capabilities = [
			'edit_posts',
			'edit_others_posts',
			'edit_zenboards_task',
			'read_zenboards_task',
			'delete_zenboards_task',
			'read_private_zenboards_tasks',
			'edit_zenboards_tasks',
			'publish_zenboards_tasks',
			'delete_zenboards_tasks',
			'edit_others_zenboards_tasks',
			'manage_zenboards',
		];

		$administrator = get_role( 'administrator' );
		if ( $administrator ) {
			foreach ( $capabilities as $capability ) {
				$administrator->add_cap( $capability );
			}
		}
	}

	private function add_admin_role() {
		remove_role( 'zenboards_admin' );

		add_role( 'zenboards_admin', esc_html__( 'ZenBoards Admin', 'zenboards' ), [
			'edit_zenboards_task',
			'read_zenboards_task',
			'delete_zenboards_task',
			'read_private_zenboards_tasks',
			'edit_zenboards_tasks',
			'publish_zenboards_tasks',
			'edit_post',
			'edit_post_meta',
			'assign_terms',
			'assign_term',
			'read',
			'upload_files',
			'edit_posts',
			'manage_zenboards',
		] );
	}

	public function add_settings() {
		$settings = get_option( ZENBOARDS_SETTINGS_NAME );
		if ( ! $settings ) {
			Base::save_settings();
		}
	}
}
