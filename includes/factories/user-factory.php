<?php

namespace ZemBoards\factories;

use ZemBoards\Entities\Role;
use ZemBoards\Utils\Helper;

class UserFactory extends ZenboardsFactory {

	protected function create_object( array $data ): object {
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
			'role'          => isset( $data['is_admin'] ) ? 'administrator' : 'subscriber',
		] );
		if ( is_wp_error( $user_id ) ) {
			Helper::error_log( $user_id->get_error_message() );
		}

		$user = get_user( $user_id );
		if ( ! $user ) {
			Helper::error_log( 'Could not create user' );

			return (object) [];
		}
		if ( $data['is_admin'] ?? false ) {
			$user->add_cap( 'manage_gemboards' );
		}

		if ( ! empty( $data['projects'] ) ) {
			$roles = [ 'admin', 'member' ];
			foreach ( $data['projects'] as $project ) {
				$role = new Role();
				$role->set_object_id( $project );
				$role->set_user_id( $user_id );
				$role->set_role( $roles[ array_rand( $roles ) ] );
				$role->save();
			}
		}

		return $user;
	}
}
