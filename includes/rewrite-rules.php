<?php
namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class RewriteRules { 
    public static function init(){
        $self = new self();
        add_action('init', array($self, 'add_rewrite_rules'));
        add_filter('query_vars', array($self, 'set_query_vars'));
    }

    public function add_rewrite_rules(){
        add_rewrite_rule(
            // '^workspace/?$',  // URL path: yoursite.com/workspace
            '^workspace(?:/(.*))?/?$',  // URL path: yoursite.com/workspace, @Fixed for nested submenu like yoursite.com/workspace/boards
            'index.php?zenboards_app_route=workspace',
            'top'
        );
    }

    public function set_query_vars($vars){
        $vars[] = 'zenboards_app_route';
        return $vars;
    }
}