<?php

namespace ZenBoards\Hooks;

use WP_User;
use ZenBoards\Utils\Helper;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class User {

	protected bool $has_avatar = false;

	public static function init() {
		$self = new self();

		add_filter( 'get_avatar_url', [ $self, 'replace_avatar_url' ], 10, 2 );
		add_filter( 'user_profile_picture_description', [ $self, 'replace_profile_picture_description' ], 10, 2 );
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
			$custom_avatar = get_user_meta( $user->ID, 'zenboards_avatar', true );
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
			/* translators: %s: Zenboards settings URL. */
				__( '<a href="%s">You can change your profile picture on Zenboards settings</a>.', 'zenboards' ),
				Helper::get_settings_url()
			);
		}

		return $description;
	}

}
