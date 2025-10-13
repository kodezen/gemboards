<?php
namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class RewriteRules {
	public static function init() {
		$self = new self();
		add_action( 'init', array( $self, 'add_rewrite_rules' ) );
		add_filter( 'query_vars', array( $self, 'set_query_vars' ) );
	}

	public function add_rewrite_rules() {
        // Agile Method

        // Project
        // └── Sprints
        //     └── Boards (views of sprint tasks)

		// === Workspace Root ===
        add_rewrite_rule(
            '^workspace/?$',
            'index.php?zenboards_app_route=workspace',
            'top'
        );

        // === Boards ===
        add_rewrite_rule(
            '^workspace/boards/?$',
            'index.php?zenboards_app_route=boards',
            'top'
        );
        
        add_rewrite_rule(
            '^workspace/boards/([0-9]+)/?$',
            'index.php?zenboards_app_route=boards&board_id=$matches[1]',
            'top'
        );

        add_rewrite_rule(
            '^workspace/boards/([0-9]+)/backlog/?$',
            'index.php?zenboards_app_route=boards/backlog&board_id=$matches[1]',
            'top'
        );

        // === Projects & Sprints ===
        add_rewrite_rule(
            '^workspace/projects/([0-9]+)/sprints/?$',
            'index.php?zenboards_app_route=projects/sprints&project_id=$matches[1]',
            'top'
        );

        add_rewrite_rule(
            '^workspace/projects/([0-9]+)/sprints/([0-9]+)/?$',
            'index.php?zenboards_app_route=projects/sprints/view&project_id=$matches[1]&sprint_id=$matches[2]',
            'top'
        );

        add_rewrite_rule(
            '^workspace/projects/([0-9]+)/sprints/([0-9]+)/board/?$',
            'index.php?zenboards_app_route=projects/sprints/board&project_id=$matches[1]&sprint_id=$matches[2]',
            'top'
        );

        // === Teams ===
        add_rewrite_rule(
            '^workspace/team/([0-9]+)/?$',
            'index.php?zenboards_app_route=team&team_id=$matches[1]',
            'top'
        );
        // === Profile ===
        add_rewrite_rule(
            '^workspace/profile/?$',
            'index.php?zenboards_app_route=profile',
            'top'
        );

        // Settings
        add_rewrite_rule(
            '^workspace/settings/?$',
            'index.php?zenboards_app_route=settings',
            'top'
        );

         add_rewrite_rule(
            '^workspace/login/?$',
            'index.php?zenboards_app_route=login',
            'top'
        );
	}

	public function set_query_vars( $vars ) {
		$vars[] = 'zenboards_app_route';
		$vars[] = 'board_id';
		$vars[] = 'project_id';
		$vars[] = 'sprint_id';
		$vars[] = 'team_id';
		return $vars;
	}
}
