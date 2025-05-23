<?php
namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
class Database {

	public static function init() {
		$self = new self();
		add_action( 'init', [ $self, 'register_post_type' ] );
		add_action( 'init', [ $self, 'register_taxonomy' ] );
	}

	public static function create_initial_custom_table() {
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';
		global $wpdb;
		$prefix          = $wpdb->prefix;
		$charset_collate = $wpdb->get_charset_collate();
		Database\CreateBoardsTable::up( $prefix, $charset_collate );
		Database\CreateSprintsTable::up( $prefix, $charset_collate );
		Database\CreateColumnsTable::up( $prefix, $charset_collate );
		Database\CreateCardsTable::up( $prefix, $charset_collate );
		Database\CreateCardAssigneesTable::up( $prefix, $charset_collate );
	}

	public function register_post_type() {
		$post_type = ZENBOARDS_PLUGIN_SLUG . '_task';
		register_post_type($post_type, [
			'label' => 'Task',
			'public' => true,
			'supports' => ['title', 'editor', 'author'],
			'show_in_rest' => true
		]);
	}

	public function register_taxonomy(){
		$post_type = ZENBOARDS_PLUGIN_SLUG . '_task';
		
		register_taxonomy( ZENBOARDS_PLUGIN_SLUG . '_priority', $post_type, [
			'label' => 'Priority',
			'public' => true,
			'hierarchical' => false,
			'show_in_rest' => true
		]);
	
		register_taxonomy( ZENBOARDS_PLUGIN_SLUG . '_label', $post_type, [
			'label' => 'Labels',
			'public' => true,
			'hierarchical' => false,
			'show_in_rest' => true
		]);
	}
}
