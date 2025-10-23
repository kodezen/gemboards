<?php

namespace ZenBoards\Utils;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Caching {

	/**
	 * Get transient version.
	 *
	 * When using transients with unpredictable names, e.g. those containing a md5
	 * hash in the name, we need a way to invalidate them all at once.
	 *
	 * When using default WP transients we're able to do this with a DB query to
	 * delete transients manually.
	 *
	 * With external cache however, this isn't possible. Instead, this function is used
	 * to append a unique string (based on time()) to each transient. When transients
	 * are invalidated, the transient version will increment and data will be regenerated.
	 *
	 * Raised in issue https://github.com/woocommerce/woocommerce/issues/5777.
	 * Adapted from ideas in http://tollmanz.com/invalidation-schemes/.
	 *
	 * @param string $group Name for the group of transients we need to invalidate.
	 * @param boolean $refresh true to force a new version.
	 *
	 * @return string transient version based on time(), 10 digits.
	 */
	public static function get_transient_version( string $group, bool $refresh = false ): string {
		$transient_name  = $group . '-transient-version';
		$transient_value = get_transient( $transient_name );

		if ( false === $transient_value || true === $refresh ) {
			$transient_value = (string) time();

			set_transient( $transient_name, $transient_value );
		}

		return $transient_value;
	}

	/**
	 * Get prefix for use with wp_cache_set. Allows all cache in a group to be invalidated at once.
	 *
	 * @param string $group Group of cache to get.
	 *
	 * @return string Prefix.
	 */
	public static function get_cache_prefix( string $group ): string {
		$prefix = wp_cache_get( 'zenboards_' . $group . '_cache_prefix', $group );

		if ( false === $prefix ) {
			$prefix = microtime();
			wp_cache_set( 'zenboards_' . $group . '_cache_prefix', $prefix, $group );
		}

		return 'zenboards_cache_' . $prefix . '_';
	}

}
