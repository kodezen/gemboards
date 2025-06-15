<?php

namespace ZenBoards\Orm;

use ZenBoards\Classes\Exception\ZenboardsException;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Abstract DB base class managing wpdb and prefix.
 */
abstract class AbstractDb {

	/**
	 * Table prefix.
	 *
	 * @var string
	 */
	protected string $prefix;

	/**
	 * Charset and collate string.
	 *
	 * @var string
	 */
	protected string $charsetCollate;

	/**
	 * WPDB instance.
	 *
	 * @var \wpdb
	 */
	protected \wpdb $wpdb;

	/**
	 * Constructor.
	 *
	 * @throws ZenboardsException
	 */
	public function __construct() {
		global $wpdb;
		if ( ! $wpdb ) {
			throw new ZenboardsException( 'Global $wpdb is not available.' );
		}
		$this->wpdb           = $wpdb;
		$this->prefix         = $wpdb->prefix;
		$this->charsetCollate = $wpdb->get_charset_collate();
	}

	/**
	 * Add prefix to table name.
	 *
	 * @param string $table Table name without prefix.
	 *
	 * @return string Prefixed table name.
	 */
	public static function add_prefix( string $table ): string {
		global $wpdb;
		return $wpdb->prefix . $table;
	}

	/**
	 * Prefix a table name.
	 *
	 * @param string $table Table name without prefix.
	 *
	 * @return string Prefixed table name.
	 */
	public function table( string $table ): string {
		return $this->prefix . $table;
	}
}
