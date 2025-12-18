<?php

namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Admin {

	public static function init() {
		$self = new self();
		add_action( 'admin_menu', [ $self, 'register_menu' ] );
		add_action( 'admin_notices', [ $self, 'configuration_check' ] );
	}

	public function register_menu() {
		$icon_url = ZENBOARDS_PLUGIN_ROOT_URI . 'assets/images/logo.svg';
		add_menu_page(
			__( 'ZenBoards', 'zenboards' ),
			'ZenBoards',
			'manage_options',
			'zenboards-settings',
			[ $this, 'render_dashboard' ],
			$icon_url,
			95
		);
	}

	public function render_dashboard() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}

		echo '<div id="zenboards-admin-settings"></div>';
	}

	public function configuration_check() : void {
		if ( empty( get_option( 'permalink_structure' ) ) ) {
			echo '<div class="notice notice-error"><p><strong>ZenBoards: Please select a permalink structure other than "Plain" in <a href="' . esc_url(  admin_url( 'options-permalink.php' ) ) . '">Permalink Settings</a>.</strong></p></div>';
		}

		if ( empty( get_option( ZENBOARDS_SETTINGS_NAME ) ) ) {
			$settings_url = admin_url( 'admin.php?page=zenboards-settings' );
			echo '<div class="notice notice-error"><p>';
			echo '<strong>ZenBoards is not properly configured.</strong> ';
			echo 'Please configure it from here: <a href="' . esc_url( $settings_url ) . '">ZenBoards Settings</a>.';
			echo '</p></div>';
		}
	}
}
