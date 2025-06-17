<?php
namespace ZenBoards\Frontend;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Template {
	public static function init() {
		$self = new self();
		add_filter( 'template_include', array( $self, 'template_include' ) );
	}

	public function template_include( $template ) {
		$route = get_query_var( 'zenboards_app_route' );
        var_dump($route);
		if ( ! empty( $route ) ) {
			return ZENBOARDS_TEMPLATES_DIR_PATH . 'app.php';
		}

		return $template;
	}
}
