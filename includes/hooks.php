<?php
namespace ZenBoards;

use ZenBoards\Hooks\User;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

Classes\Mention\Task::init();
Classes\Mention\Comment::init();
User::init();

add_filter( 'rest_comment_collection_params', 'zenboard_task_comment_query_params' );

add_filter( 'rest_comment_query', 'zenboard_task_comment_query', 10, 2 );

add_action( 'zenboard/task/mentioned', 'zenboard_task_mention_notification', 10, 2 );
add_action( 'zenboard/task_comment/mentioned', 'zenboard_task_comment_mention_notification', 10, 2 );

add_action( 'zenboards/card/user_assigned', 'zenboard_add_card_users_activity', 10, 2  );
add_action( 'zenboards/card/user_removed', 'zenboard_remove_card_users_activity', 10, 2  );
add_action( 'zenboard/board/member/assigned', 'zenboard_board_member_assigned', 10, 2  );
add_action( 'zenboard/board/member/removed', 'zenboard_board_member_removed', 10, 2  );
add_action( 'admin_bar_menu', 'zenboards_top_bar_link', 999 );
