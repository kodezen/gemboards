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
        // yoursite.com/workspace – Workspace dashboard
        // yoursite.com/workspace/boards/1 – View Board ID 1
        // yoursite.com/workspace/boards/1/backlog – View backlog for Board 1
        // yoursite.com/workspace/boards/1?task_id=1 – Open task in Board 1
        // yoursite.com/workspace/projects/42/sprints – Sprints list for Project ID 42
        // yoursite.com/workspace/projects/42/sprints/5 – Sprint 5 of Project 42
        // yoursite.com/workspace/projects/42/sprints/5/board – Board view for a sprint
        // yoursite.com/workspace/team/7 – Team view

        add_rewrite_rule(
            '^workspace/?$',
            'index.php?zenboards_app_route=workspace',
            'top'
        );

        add_rewrite_rule(
            '^workspace/boards/([0-9]+)/?$',
            'index.php?zenboards_app_route=board&board_id=$matches[1]',
            'top'
        );

        add_rewrite_rule(
            '^workspace/boards/([0-9]+)/backlog/?$',
            'index.php?zenboards_app_route=backlog&board_id=$matches[1]',
            'top'
        );

        add_rewrite_rule(
            '^workspace/projects/([0-9]+)/sprints/?$',
            'index.php?zenboards_app_route=sprints&project_id=$matches[1]',
            'top'
        );

        add_rewrite_rule(
            '^workspace/projects/([0-9]+)/sprints/([0-9]+)/?$',
            'index.php?zenboards_app_route=sprint&project_id=$matches[1]&sprint_id=$matches[2]',
            'top'
        );

        add_rewrite_rule(
            '^workspace/projects/([0-9]+)/sprints/([0-9]+)/board/?$',
            'index.php?zenboards_app_route=sprint_board&project_id=$matches[1]&sprint_id=$matches[2]',
            'top'
        );

        add_rewrite_rule(
            '^workspace/team/([0-9]+)/?$',
            'index.php?zenboards_app_route=team&team_id=$matches[1]',
            'top'
        );
    }

    public function set_query_vars($vars){
        $vars[] = 'zenboards_app_route';
        $vars[] = 'board_id';
        $vars[] = 'project_id';
        $vars[] = 'sprint_id';
        $vars[] = 'team_id';
        return $vars;
    }
}