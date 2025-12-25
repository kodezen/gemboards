<?php

trait Gemboards_Test_Helper {

	protected function create_and_set_admin_user() {
		$role = get_role( 'administrator' );
		$role->add_cap( 'manage_gemboards' );

		/** @var WP_UnitTestCase $this */
		$user_id = $this->factory()->user->create( [
			'role' => 'administrator',
		] );
		wp_set_current_user( $user_id );

		return $user_id;
	}

	protected function create_and_set_subscriber_user() {
		/** @var WP_UnitTestCase $this */
		$user_id = $this->factory()->user->create( [
			'role' => 'subscriber',
		] );
		wp_set_current_user( $user_id );

		return $user_id;
	}

}
