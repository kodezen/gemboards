<?php

namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use Exception;
use ZenBoards\Settings\Base;
use ZenBoards\Utils\Helper;

class Installer {

	public static function init() {
		add_action( 'init', [ __CLASS__, 'check_version' ], 5 );
	}

	/**
	 * Check version & run installer if needed.
	 *
	 * @since 0.0.4
	 * @return void
	 */
	public static function check_version() {
		$requires_update = version_compare( get_option( 'zenboards_version' ), ZENBOARDS_VERSION, '<' );
		if ( ! defined( 'IFRAME_REQUEST' ) && $requires_update ) {
			define( 'ZENBOARDS_UPDATING', true );
			// Run the installer.
			self::install();

			/**
			 * Run after Zenboards has been updated.
			 *
			 * @since 0.0.4
			 */
			do_action( 'zenboards/updated' );
		}
	}

	public static function install() {
		if ( ! is_blog_installed() ) {
			return;
		}

		// Check if we are not already running this routine.
		if ( 'yes' === get_transient( 'zenboards_installing' ) ) {
			return;
		}

		// If we made it till here nothing is running yet, lets set the transient now.
		set_transient( 'zenboards_installing', 'yes', MINUTE_IN_SECONDS * 10 );

		define( 'ZENBOARDS_INSTALLING', true );

		global $wpdb;
		$wpdb->hide_errors();

		try {
			$self = new self();
			Database::create_initial_custom_table();
			$self->add_role();
			$self->add_settings();

			update_option( 'zenboards_version', ZENBOARDS_VERSION );
		} catch ( Exception $e ) {
			Helper::error_log( $e->getMessage() );
		} finally {
			delete_transient( 'zenboards_installing' );
		}

		/**
		 * Run after Zenboards has been installed or updated.
		 *
		 * @since 0.0.4
		 */
		do_action( 'zenboards/installed' );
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
