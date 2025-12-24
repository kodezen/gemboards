<?php

abstract class Zenboards_Ajax_TestCase extends WP_Ajax_UnitTestCase {

	use Zenboards_Test_Helper;

	protected string $action = '';
	protected string $nonce = 'gemboards_nonce';
	protected string $namespace = 'gemboards';

	/**
	 * @testdox without nonce.
	 * @test
	 */
	public function without_nonce() {
		$_POST['action'] = $this->get_ajax_action();

		try {
			$this->_handleAjax( $_POST['action'] );
		} catch ( WPAjaxDieStopException|WPAjaxDieContinueException $e ) {
		}

		$response = json_decode( $this->_last_response, true );
		$this->assertJson( $this->_last_response );
		$this->assertIsArray( $response );
		$this->assertArrayHasKey( 'success', $response );
		$this->assertFalse( $response['success'] );
	}

	/**
	 * @testdox with invalid nonce.
	 * @test
	 */
	public function invalid_nonce() {
		$_POST['action']   = $this->get_ajax_action();
		$_POST['security'] = wp_create_nonce( 'gemboards_invalid_nonce' );

		try {
			$this->_handleAjax( $_POST['action'] );
		} catch ( WPAjaxDieStopException|WPAjaxDieContinueException $e ) {
		}

		$response = json_decode( $this->_last_response, true );
		$this->assertJson( $this->_last_response );
		$this->assertIsArray( $response );
		$this->assertArrayHasKey( 'success', $response );
		$this->assertFalse( $response['success'] );
	}

	protected function _test_empty_body() {
		$this->send_ajax();
		$this->test_ajax_error();
	}

	abstract public function test_ajax();

	protected function send_ajax( bool $with_user = true ) {
		if ( $with_user ) {
			$this->create_and_set_admin_user();
		}

		$_POST['action']   = $this->get_ajax_action();
		$_POST['security'] = $this->get_nonce();

		try {
			$this->_handleAjax( $_POST['action'] );
		} catch ( WPAjaxDieContinueException|WPAjaxDieStopException $e ) {
		}
	}

	protected function test_ajax_error() {
		$response = json_decode( $this->_last_response, true );
		$this->assertJson( $this->_last_response );
		$this->assertIsArray( $response );
		$this->assertArrayHasKey( 'success', $response );
		$this->assertFalse( $response['success'] );
		$this->assertArrayHasKey( 'data', $response );
		$this->assertArrayHasKey( 'message', $response['data'] );
		$this->assertIsString( $response['data']['message'] );
	}

	protected function test_ajax_success() {
		$response = json_decode( $this->_last_response, true );
		$this->assertJson( $this->_last_response );
		$this->assertIsArray( $response );
		$this->assertArrayHasKey( 'success', $response );
		$this->assertTrue( $response['success'] );
		$this->assertArrayHasKey( 'data', $response );
	}

	protected function get_ajax_action(): string {
		return "$this->namespace/$this->action";
	}

	protected function get_nonce() {
		return wp_create_nonce( $this->nonce );
	}

	protected function modify_color( $hex ): string {
		$hex = ltrim( $hex, '#' );
		$num = hexdec( $hex );
		$num = ( $num + 1 ) & 0xFFFFFF;

		return sprintf( '#%06X', $num );
	}
}
