<?php
/*
 * Plugin Name:		ZenBoard
 * Plugin URI:		http://zenboardlms.net
 * Description:		Project management software
 * Version:			2.9.0
 * Author:			Kodezen Limited
 * Author URI:		http://zenboardlms.net
 * License:			GPL-3.0+
 * License URI:		http://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain:		zenboard
 * Domain Path:		/languages/
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

final class ZenBoard {

	private function __construct() {
		$this->define_constants();
		$this->load_dependency();
		register_activation_hook( __FILE__, [ $this, 'activate' ] );
		register_deactivation_hook( __FILE__, [ $this, 'deactivate' ] );
		add_action( 'activated_plugin', array( $this, 'activated_redirect' ), 10, 2 );
		add_action( 'plugins_loaded', [ $this, 'on_plugins_loaded' ] );
		add_action( 'zenboard_loaded', [ $this, 'init_plugin' ] );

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
		define( 'ZENBOARD_VERSION', '2.9.0' );
		define( 'ZENBOARD_DB_VERSION', '1.1' );
		define( 'ZENBOARD_SETTINGS_NAME', 'zenboard_settings' );
		define( 'ZENBOARD_PLUGIN_FILE', __FILE__ );
		define( 'ZENBOARD_PLUGIN_BASENAME', plugin_basename( __FILE__ ) );
		define( 'ZENBOARD_PLUGIN_SLUG', 'zenboard' );
		define( 'ZENBOARD_PLUGIN_ROOT_URI', plugins_url( '/', __FILE__ ) );
		define( 'ZENBOARD_ROOT_DIR_PATH', plugin_dir_path( __FILE__ ) );
		define( 'ZENBOARD_INCLUDES_DIR_PATH', ZENBOARD_ROOT_DIR_PATH . 'includes/' );
		define( 'ZENBOARD_ASSETS_DIR_PATH', ZENBOARD_ROOT_DIR_PATH . 'assets/' );
		define( 'ZENBOARD_ADDONS_DIR_PATH', ZENBOARD_ROOT_DIR_PATH . 'addons/' );
		define( 'ZENBOARD_ASSETS_URI', ZENBOARD_PLUGIN_ROOT_URI . 'assets/' );
		define( 'ZENBOARD_TEMPLATE_DEBUG_MODE', false );
	}

	/**
	 * When WP has loaded all plugins, trigger the `zenboard_loaded` hook.
	 *
	 * This ensures `zenboard_loaded` is called only after all other plugins
	 * are loaded, to avoid issues caused by plugin directory naming changing
	 *
	 * @since 1.0.0
	 */
	public function on_plugins_loaded() {
		do_action( 'zenboard_loaded' );
	}

	/**
	 * Initialize the plugin
	 *
	 * @return void
	 */
	public function init_plugin() {
		// Init action.
		do_action( 'zenboard_before_init' );
		
		$this->dispatch_hooks();
		// Init action.
		do_action( 'zenboard_init' );
	}

	public function dispatch_hooks() {

	}


	public function load_dependency() {
		require_once ZENBOARD_INCLUDES_DIR_PATH . 'autoload.php';
	}

	public function activate() {
		
	}

	public function deactivate() {

	}

}

/**
 * Initializes the main plugin
 *
 * @return \ZenBoard
 */
function zenboard_start() {
	return ZenBoard::init();
}

// Plugin Start
zenboard_start();
