<?php

namespace GemBoards\Hooks;

use GemBoards\Classes\PermissionResolver;
use GemBoards\Utils\Helper;
use WP_User;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class User {

	protected bool $has_avatar = false;

	public static function init() {
		$self = new self();

		add_filter( 'get_avatar_url', [ $self, 'replace_avatar_url' ], 10, 2 );
		add_filter( 'user_profile_picture_description', [ $self, 'replace_profile_picture_description' ], 10, 2 );
		add_filter( 'user_has_cap', [ $self, 'extend_user_capabilities' ], 10, 4);
	}

	/**
	 * Override the default avatar with user's custom one
	 */
	public function replace_avatar_url( $url, $id_or_email ) {
		$user = false;

		if ( is_numeric( $id_or_email ) ) {
			$user = get_user_by( 'id', (int) $id_or_email );
		} elseif ( is_object( $id_or_email ) && ! empty( $id_or_email->user_id ) ) {
			$user = get_user_by( 'id', (int) $id_or_email->user_id );
		} elseif ( is_string( $id_or_email ) ) {
			$user = get_user_by( 'email', $id_or_email );
		}

		if ( $user ) {
			$custom_avatar = get_user_meta( $user->ID, 'gemboards_avatar', true );
			if ( ! empty( $custom_avatar ) ) {
				$avatar_url = wp_get_attachment_image_url( absint( $custom_avatar ) );
				if ( ! empty( $avatar_url ) ) {
					$this->has_avatar = true;

					return $avatar_url;
				}
			}
		}

		return $url;
	}

	public function replace_profile_picture_description( string $description, WP_User $user ): string {
		if ( $this->has_avatar ) {
			return sprintf(
			/* translators: %s: Gemboards settings URL. */
				__( '<a href="%s">You can change your profile picture on Gemboards settings</a>.', 'gemboards' ),
				Helper::get_settings_url()
			);
		}

		return $description;
	}

	public function extend_user_capabilities( $all_caps, $caps, $args, $user ) {
		global $gemboards_settings;
		$permissions = array_keys( (array) $gemboards_settings->permissions);

		foreach ( $caps as $cap ) {
			if ( in_array($cap, $permissions, true) && isset( $args[2]) ) {
				if ( true === ( $all_caps['manage_gemboards'] ?? false ) ) {
					$all_caps[ $cap ] = true;
				} elseif ( PermissionResolver::can( $cap, $args[2] ) ) {
					$all_caps[ $cap ] = true;
				}
			}
		}

		return $all_caps;
	}
}
