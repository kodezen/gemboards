<?php

namespace ZenBoards\factories;

use ZenBoards\Entities\Role;
use ZenBoards\Utils\Helper;

class UserFactory extends ZenboardsFactory {

	protected array $project_ids = [];
	protected bool $is_admin = false;
	protected array $roles = [ 'admin', 'member' ];

	public function with_projects( array $project_ids ): UserFactory {
		$this->project_ids = $project_ids;

		return $this;
	}

	public function with_admin_role( bool $is_admin ): UserFactory {
		$this->is_admin = $is_admin;

		return $this;
	}

	protected function create_object(): object {
		$user_id = wp_insert_user( [
			'user_login'    => $this->faker->userName,
			'user_email'    => $this->faker->email,
			'user_pass'     => $this->faker->password,
			'user_nicename' => $this->faker->name,
			'user_url'      => $this->faker->url,
			'display_name'  => $this->faker->name,
			'first_name'    => $this->faker->firstName,
			'last_name'     => $this->faker->lastName,
			'description'   => $this->faker->text,
			'role'          => $this->is_admin ? 'administrator' : 'subscriber',
		] );
		if ( is_wp_error( $user_id ) ) {
			Helper::error_log( $user_id->get_error_message() );
		}

		$user = get_user( $user_id );
		if ( ! $user ) {
			Helper::error_log( 'Could not create user' );

			return (object) [];
		}
		$user->add_cap( 'manage_zenboards' );

		if ( ! empty( $this->project_ids ) ) {
			foreach ( $this->project_ids as $project_id ) {
				$role = new Role();
				$role->set_object_id( $project_id );
				$role->set_user_id( $user_id );
				$role->set_role( $this->roles[ array_rand( $this->roles ) ] );
				$role->save();
			}
		}

		return $user;
	}
}
