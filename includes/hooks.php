<?php

namespace ZenBoards;

use ZenBoards\Hooks\User;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

Classes\Mention\Task::init();
Classes\Mention\Comment::init();
User::init();

add_filter( 'rest_comment_collection_params', 'zenboards_task_comment_query_params' );

add_filter( 'rest_comment_query', 'zenboards_task_comment_query', 10, 2 );

add_action( 'zenboards/task/mentioned', 'zenboards_task_mention_notification', 10, 2 );
add_action( 'zenboards/task_comment/mentioned', 'zenboards_task_comment_mention_notification', 10, 2 );

add_action( 'zenboards/board/member/assigned', 'zenboards_board_member_assigned', 10, 2 );
add_action( 'zenboards/board/member/removed', 'zenboards_board_member_removed', 10, 2 );
add_action( 'admin_bar_menu', 'zenboards_top_bar_link', 999 );
