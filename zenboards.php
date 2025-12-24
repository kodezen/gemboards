<?php
/*
 * Plugin Name:		ZenBoards
 * Plugin URI:		https://zenboards.pro
 * Description:		Project management software
 * Version:			0.0.5
 * Author:			Kodezen Limited
 * Author URI:		https://kodezen.com
 * License:			GPL-3.0+
 * License URI:		http://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain:		zenboards
 * Domain Path:		/languages/
 */

use ZenBoards\API;
use ZenBoards\hooks\Activity;
use ZenBoards\hooks\Board;
use ZenBoards\hooks\Dashboard;
use ZenBoards\hooks\Menu;
use ZenBoards\Installer;
use ZenBoards\Utils\Helper;
use ZenBoards\ZenboardsCLI;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

final class ZenBoards {

	private function __construct() {
		$this->define_constants();
		$this->set_global_settings();
		$this->load_dependency();
		Installer::init();
		register_activation_hook( __FILE__, [ $this, 'activate' ] );
		register_deactivation_hook( __FILE__, [ $this, 'deactivate' ] );
		add_action( 'plugins_loaded', [ $this, 'on_plugins_loaded' ] );
		add_action( 'zenboards_loaded', [ $this, 'init_plugin' ] );
	}

	public static function init() {
		static $instance = false;

		if ( ! $instance ) {
			$instance = new self();
		}

		return $instance;
	}

	public function define_constants() {
		/**
		 * Defines CONSTANTS for Whole plugins.
		 */
		define( 'ZENBOARDS_VERSION', '0.0.5' );
		define( 'ZENBOARDS_DB_VERSION', '0.0.1' );
		define( 'ZENBOARDS_SETTINGS_NAME', 'zenboards_settings' );
		define( 'ZENBOARDS_PLUGIN_FILE', __FILE__ );
		define( 'ZENBOARDS_PLUGIN_BASENAME', plugin_basename( __FILE__ ) );
		define( 'ZENBOARDS_PLUGIN_SLUG', 'zenboards' );
		define( 'ZENBOARDS_PLUGIN_ROOT_URI', plugins_url( '/', __FILE__ ) );
		define( 'ZENBOARDS_ROOT_DIR_PATH', plugin_dir_path( __FILE__ ) );
		define( 'ZENBOARDS_INCLUDES_DIR_PATH', ZENBOARDS_ROOT_DIR_PATH . 'includes/' );
		define( 'ZENBOARDS_TEMPLATES_DIR_PATH', ZENBOARDS_ROOT_DIR_PATH . 'templates/' );
		define( 'ZENBOARDS_ASSETS_DIR_PATH', ZENBOARDS_ROOT_DIR_PATH . 'assets/' );
		define( 'ZENBOARDS_ADDONS_DIR_PATH', ZENBOARDS_ROOT_DIR_PATH . 'addons/' );
		define( 'ZENBOARDS_ASSETS_URI', ZENBOARDS_PLUGIN_ROOT_URI . 'assets/' );
		define( 'ZENBOARDS_TEMPLATE_DEBUG_MODE', false );
	}

	/**
	 * When WP has loaded all plugins, trigger the `zenboards_loaded` hook.
	 *
	 * This ensures `zenboards_loaded` is called only after all other plugins
	 * are loaded, to avoid issues caused by plugin directory naming changing
	 *
	 * @since 1.0.0
	 */
	public function on_plugins_loaded() {
		do_action( 'zenboards_loaded' );
	}

	/**
	 * Initialize the plugin
	 *
	 * @return void
	 */
	public function init_plugin() {
		// Init action.
		do_action( 'zenboards_before_init' );

		if ( defined( 'WP_CLI' ) && WP_CLI ) {
			try {
				WP_CLI::add_command( 'zenboards', ZenboardsCLI::class );
			} catch ( Exception $e ) {
				Helper::error_log( $e->getMessage() );
			}
		}

		$this->dispatch_hooks();
		// Init action.
		do_action( 'zenboards_init' );
	}

	public function dispatch_hooks() {
		ZenBoards\RewriteRules::init();
		ZenBoards\Frontend::init();
		ZenBoards\Assets::init();
		ZenBoards\Ajax::init();
		API::init();
		ZenBoards\Database::init();
		ZenBoards\Admin::init();

		// @TODO: make Hooks class and move this to it.
		Activity::init();
		Menu::init();
		Dashboard::init();
		Board::init();
	}

	public function set_global_settings() {
		$GLOBALS['zenboards_settings'] = json_decode( get_option( ZENBOARDS_SETTINGS_NAME, '{}' ) );
	}

	public function load_dependency() {
		require_once ZENBOARDS_INCLUDES_DIR_PATH . 'autoload.php';
		require_once ZENBOARDS_INCLUDES_DIR_PATH . 'functions.php';
		require_once ZENBOARDS_INCLUDES_DIR_PATH . 'hooks.php';
	}

	public function activate() {
		ZenBoards\Installer::install();
	}

	public function deactivate() {
	}

}

/**
 * Initializes the main plugin
 *
 * @return ZenBoards
 */
function zenboards_start() {
	return ZenBoards::init();
}

// Plugin Start
zenboards_start();
