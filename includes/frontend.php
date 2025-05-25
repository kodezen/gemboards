<?php
namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
class Frontend { 
    public static function init(){
        $self = new self();
        add_filter('show_admin_bar', array($self, 'hide_admin_bar_for_workspace'));

        Frontend\Template::init();
    }

    public function hide_admin_bar_for_workspace($show){
        if (is_admin()) {
            return $show;
        }
    
        if (get_query_var('zenboards_app_route') === 'workspace') {
            return false;
        }
    
        return $show;
    }

}