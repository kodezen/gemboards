<?php

namespace GemBoards\Utils;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Caching {

	/**
	 * Get prefix for use with wp_cache_set. Allows all cache in a group to be invalidated at once.
	 *
	 * @param string $group Group of cache to get.
	 *
	 * @return string Prefix.
	 */
	public static function get_cache_prefix( string $group ): string {
		$prefix = wp_cache_get( 'gemboards_' . $group . '_cache_prefix', $group );

		if ( false === $prefix ) {
			$prefix = microtime();
			wp_cache_set( 'gemboards_' . $group . '_cache_prefix', $prefix, $group );
		}

		return 'gemboards_cache_' . $prefix . '_';
	}

}
