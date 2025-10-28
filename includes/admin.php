<?php

namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Admin {

	public static function init() {
		$self = new self();
		add_action( 'admin_menu', [ $self, 'register_menu' ] );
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
}
