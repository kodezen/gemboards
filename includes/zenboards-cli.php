<?php

namespace ZemBoards;

use cli\progress\Bar;
use WP_CLI;
use WP_CLI\ExitException;
use WP_CLI\NoOp;
use WP_User;
use ZemBoards\Entities\Board;
use ZemBoards\Entities\Card;
use ZemBoards\Entities\Project;
use ZemBoards\factories\BoardFactory;
use ZemBoards\factories\CardFactory;
use ZemBoards\factories\FolderFactory;
use ZemBoards\factories\ProjectFactory;
use ZemBoards\factories\SprintFactory;
use ZemBoards\factories\UserFactory;
use ZemBoards\Utils\Helper;
use ZemBoardsPro\Entities\Sprint;
use function WP_CLI\Utils\make_progress_bar;

class ZenboardsCLI {

	/**
	 * @var Bar|NoOp
	 */
	public static $progress;

	/**
	 * Generate dummy data
	 *
	 * ## OPTIONS
	 *
	 * [--projects=<count>]
	 * : Number of projects to generate
	 *
	 * [--boards=<count>]
	 * : Number of boards to generate
	 *
	 * [--cards=<count>]
	 * : Number of cards to generate
	 *
	 * [--users=<count>]
	 * : Number of users to generate
	 *
	 * @when after_wp_load
	 * @throws ExitException
	 */
	public function generate( $args, $assoc_args ) {
		$projects_count = absint($assoc_args['projects'] ?? 1);
		$boards_count   = absint($assoc_args['boards'] ?? 1);
		if ( ! isset( $assoc_args['cards'] ) ) {
			WP_CLI::error( __( 'Please specify cards count.', 'gemboards' ) );
		}
		$cards_count = absint( $assoc_args['cards'] );

		WP_CLI::line( __( 'Generating projects......', 'gemboards' ) );
		$projects = Project::factory()->create( $projects_count );
		if ( ! is_array( $projects ) ) {
			$projects = [ $projects ];
		}
		$project_ids = array_map( fn( $project ) => $project->get_id(), $projects );
		WP_CLI::line( sprintf( __( 'Generated projects: (%d)', 'gemboards' ), $projects_count ) );
		WP_CLI::line();

		$assignees   = [];
		$users_count = absint( $assoc_args['users'] ?? 0 );
		if ( $users_count ) {
			WP_CLI::line( __( 'Generating users......', 'gemboards' ) );
			$users = UserFactory::init()->with( [
				'projects' => $project_ids,
			] )->create( $users_count );
			if ( ! is_array( $users ) ) {
				$assignees = [ $users->ID ];
			} else {
				$assignees = array_map( fn( WP_User $user ) => $user->ID, $users );
			}
			WP_CLI::line( sprintf( __( 'Generated users: (%d)', 'gemboards' ), $users_count ) );
			WP_CLI::line();
		}

		$GLOBALS['gemboards_generating'] = true;
		$total_items                     = ( $projects_count * $boards_count * $cards_count ) + ( $projects_count * max( $boards_count - 1, 1 ) ) + max( absint( ( $projects_count * $boards_count * $cards_count ) / 4 ), 1 );
		self::$progress                  = make_progress_bar( 'Generating boards, cards, and more for each project', $total_items );
		foreach ( $projects as $project ) {
			$folder_count = max( $boards_count - 1, 1 );
			$folders      = FolderFactory::init()->with( [
				'project_id' => $project->get_id(),
			] )->create( $folder_count );
			if ( 1 === $folder_count ) {
				$folders = [ $folders ];
			}
			$folder_ids = array_map( fn( $folder ) => $folder->get_id(), $folders );
			$folder_ids = [ 0, ... $folder_ids ];

			/** @var Board[] $boards */
			$boards = Board::factory()->with( [
				'project_id' => $project->get_id(),
				'folder_id'  => $folder_ids[ array_rand( $folder_ids ) ],
			] )->create( $boards_count );
			if ( 1 === $boards_count ) {
				$boards = [ $boards ];
			}

			foreach ( $boards as $board ) {
				if ( ! $board->get_id() ) {
					continue;
				}

				$sprints = [];
				if ( 'scrum' === $board->get_board_type() && Helper::has_pro() ) {
					$sprints = Sprint::factory()->with( [
						'board_id' => $board->get_id()
					] )->create( max( absint( $cards_count / 4 ), 1 ) );
					$sprints = array_map( fn( $sprint ) => $sprint->get_id(), $sprints );
					$sprints = [ 0, ... $sprints ];
				}
				$column_ids = array_map( fn( $column ) => $column->get_id(), $board->get_columns() );

				Card::factory()
				    ->with( [
					    'board_id'  => $board->get_id(),
					    'assignees' => $assignees,
					    'sprint_id' => 'scrum' === $board->get_board_type() ? $sprints[ array_rand( $sprints ) ] : 0,
					    'column_id' => $column_ids[ array_rand( $column_ids ) ],
				    ] )
				    ->create( $cards_count );
			}
		}

		$GLOBALS['gemboards_generating'] = false;
		self::$progress->finish();
		WP_CLI::line();
		WP_CLI::success( "Total Generated Items: \nProjects count: $projects_count\nBoards count: " . ( $projects_count * $boards_count ) . "\nCards count: " . ( $projects_count * $boards_count * $cards_count ) );
	}

}
