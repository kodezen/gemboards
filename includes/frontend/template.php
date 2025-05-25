<?php
namespace ZenBoards\Frontend;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Template { 
    public static function init(){
        $self = new self();
        add_filter('template_include', array($self, 'template_include'));
    } 

    public function template_include($template){
        $page = get_query_var('zenboards_app_route');

        if ($page === 'workspace') {
            return ZENBOARDS_TEMPLATES_DIR_PATH . 'app.php';
        }

        return $template;
    }
}