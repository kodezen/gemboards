<?php
namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Assets {

	public static function init() {
		$self = new self();
		add_action( 'wp_enqueue_scripts', [ $self, 'frontend_scripts' ] );
	}
	

	public function frontend_scripts() {
		if (get_query_var('zenboards_app_route') !== 'workspace') { 
			return;
		}

		if ( ! did_action( 'wp_enqueue_media' ) ) {
			wp_enqueue_media();
		}

		wp_enqueue_style( 'zenboards-app-style', ZENBOARDS_ASSETS_URI . 'build/app.css', array( 'wp-components' ), filemtime( ZENBOARDS_ASSETS_DIR_PATH . 'build/app.css' ), 'all' );

		$dependencies = include ZENBOARDS_ASSETS_DIR_PATH . sprintf( 'build/app.%s.asset.php', ZENBOARDS_VERSION );

		wp_enqueue_script(
            'zenboards-app-scripts',
            ZENBOARDS_ASSETS_URI . sprintf( 'build/app.%s.js', ZENBOARDS_VERSION ),
            $dependencies['dependencies'],
            $dependencies['version'],
            true
        );
	}

	
}
