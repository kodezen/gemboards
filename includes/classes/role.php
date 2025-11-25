<?php
namespace ZenBoards\Classes;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Role {
	public static function add_member_role() {
		remove_role( 'zenboards_member' );
		add_role( 'zenboards_member', esc_html__( 'ZenBoards Member', 'academy' ), array() );

		$role_permission = array(
            'manage_zenboards_member',
			'read',
			'edit_posts',
			'read_zenboards_task',
            'edit_zenboards_task',
			'delete_zenboards_task',
		);
		$member = get_role( 'zenboards_member' );
		if ( $member ) {
			$can_upload_files = true;
			if ( $can_upload_files ) {
				$role_permission[] = 'upload_files';
			}
			foreach ( $role_permission as $cap ) {
				$member->add_cap( $cap );
			}
		}
	}

	public static function add_manager_role() {
		remove_role( 'zenboards_manager' );

		add_role( 'zenboards_manager', esc_html__( 'ZenBoards Manager', 'academy' ), array() );
		$role_permission = array(
			'manage_zenboards_manager',
			// course
			'edit_zenboards_task',
			'read_zenboards_task',
			'delete_zenboards_task',
			'read_private_zenboards_tasks',
			'edit_zenboards_tasks',
            'publish_zenboards_tasks',
			// common
			'edit_post',
			'edit_post_meta',
			'assign_terms',
			'assign_term',
			'read',
			'upload_files',
			'edit_posts',
		);

		$manager = get_role( 'zenboards_manager' );
		if ( $manager ) {
			foreach ( $role_permission as $cap ) {
				$manager->add_cap( $cap );
			}
		}

		$administrator = get_role( 'administrator' );
		if ( $administrator ) {
			$administrator->add_cap( 'edit_posts' );
			$administrator->add_cap( 'edit_others_posts' );
			$administrator->add_cap( 'manage_zenboards_manager' );
			$administrator->add_cap( 'publish_zenboards_tasks' );
			$administrator->add_cap( 'delete_zenboards_tasks' );
			$administrator->add_cap( 'edit_others_zenboards_tasks' );
		}

		if ( current_user_can( 'administrator' ) ) {
			$user_id = get_current_user_id();
            $manager = new \WP_User( $user_id );
			$manager->add_role( 'zenboards_manager' );
		}
	}
}
