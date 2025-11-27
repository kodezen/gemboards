<?php

namespace ZenBoards\Utils;

use ZenBoards\Classes\Config;
use ZenBoards\Classes\Exception\ZenboardsInvalidArgumentException;
use ZenBoards\Collections\RoleCollection;
use ZenBoards\Entities\Role;
use ZenBoards\utils\traits\Board;
use ZenBoards\utils\traits\Card;
use ZenBoards\Utils\Traits\DatetimeHelper;
use ZenBoards\utils\traits\Notification;
use ZenBoards\utils\traits\Project;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Helper {

	use DatetimeHelper, Card, Board, Project, Notification;

	const BOARDS_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_boards';
	const BOARD_CARD_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_cards';
	const CARD_ASSIGNEES_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_card_assignees';
	const BOARD_COLUMN_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_columns';
	const BOARD_ATTACHMENTS_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_task_attachments';
	const BOARD_CHECKLISTS_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_task_checklists';
	const BOARDS_NOTIFICATION_TABLE = ZENBOARDS_PLUGIN_SLUG . '_notifications';
	const BOARDS_NOTIFIED_USER_TABLE = ZENBOARDS_PLUGIN_SLUG . '_notified_users';
	const USER_BOARD_IDS_META_KEY = 'zenboards_user_board_ids';
	const BOARD_TASK_POST_TYPE = 'zenboards_task';
	const PROJECTS_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_projects';
	const FOLDERS_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_folders';

	const ROLES_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_roles';

	public static function is_valid_site_url( string $url ): bool {
		return str_starts_with( $url, get_option( 'siteurl' ) );
	}

	public static function config( string $key, $default = null ) {
		return Config::get( $key, $default );
	}

	public static function get_settings_url( string $tab = 'my-settings' ): string {
		return add_query_arg( [
			'tab' => $tab,
		], home_url( '/workspace/settings' ) );
	}

	public static function get_settings( $key, $default = null ) {
		global $zenboards_settings;

		$value = $zenboards_settings->{$key} ?? $default;
		$value = apply_filters( "zenboards/get_{$key}_settings", $value, $key );

		return apply_filters( 'zenboards/get_settings', $value, $key );
	}

	public static function move_array_item_by_key( $items, $key, $value, $new_position ) {
		$index = array_search( $value, array_column( $items, $key ) );

		if ( false === $index ) {
			return $items; // not found, return original
		}

		// Remove the item
		$item = $items[ $index ];
		unset( $items[ $index ] );

		// Reindex the array to fix numeric keys
		$items = array_values( $items );

		// Insert at new position (0-based)
		array_splice( $items, $new_position, 0, [ $item ] );

		return $items;
	}


	public static function user_is_zenboards_admin( ?int $user_id = null ): bool {
		$user_id = $user_id ?: get_current_user_id();

		if ( empty( $user_id ) ) {
			return false;
		}

		$user = get_userdata( $user_id );

		if ( current_user_can( 'manage_options' ) ) {
			return true;
		}

		if ( in_array( 'administrator', (array) $user->roles, true ) ) {
			return true;
		}

		if ( in_array( 'zenboard_admin', (array) $user->roles, true ) ) {
			return true;
		}

		return false;
	}

	/**
	 * @param int $user_id
	 * @param string $object_type
	 *
	 * @return Role[]
	 */
	public static function get_user_roles( int $user_id, string $object_type = 'project' ): array {
		try {
			return ( new RoleCollection( [
				'per_page' => - 1,
				'where'    => [
					[
						'key'   => 'user_id',
						'value' => $user_id,
					],
					[
						'key'   => 'object_type',
						'value' => $object_type,
					],
				]
			] ) )->get_results();
		} catch ( ZenboardsInvalidArgumentException $e ) {
		}

		return [];
	}

	/**
	 * Converts a string (e.g. 'yes' or 'no') to a bool.
	 *
	 * @param string|bool $string String to convert. If a bool is passed it will be returned as-is.
	 *
	 * @return bool
	 */
	public static function string_to_bool( $string ): bool {
		$string = $string ?? '';

		return is_bool( $string ) ? $string : ( 'yes' === strtolower( $string ) || 1 === $string || 'true' === strtolower( $string ) || '1' === $string );
	}

	/**
	 * Converts a bool to a 'yes' or 'no'.
	 *
	 * @param bool|string $bool Bool to convert. If a string is passed it will first be converted to a bool.
	 *
	 * @return string
	 */
	public static function bool_to_string( $bool ): string {
		if ( ! is_bool( $bool ) ) {
			$bool = self::string_to_bool( $bool );
		}

		return true === $bool ? 'yes' : 'no';
	}

	/**
	 * Implodes an array into a human-readable string with a localized conjunction before the last item.
	 *
	 * Examples:
	 * - ['a'] → "a"
	 * - ['a', 'b'] → "a or b"
	 * - ['a', 'b', 'c'] → "a, b, or c"
	 *
	 * @param array $items The list of strings to join.
	 * @param string $conjunction Optional. The conjunction to use before the last item (e.g. 'or', 'and').
	 *                            If empty, defaults to localized 'or'.
	 *
	 * @return string The imploded string.
	 */
	public static function implode_with( array $items, string $conjunction = '' ): string {
		$count = count( $items );

		if ( '' === $conjunction ) {
			$conjunction = __( 'or', 'zenboards' );
		}

		if ( $count === 0 ) {
			return '';
		}

		if ( $count === 1 ) {
			return $items[0];
		}

		if ( $count === 2 ) {
			return $items[0] . " $conjunction " . $items[1];
		}

		$last = array_pop( $items );

		return implode( ', ', $items ) . ", $conjunction " . $last;
	}

}
