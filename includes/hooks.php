<?php
namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

Classes\Mention\Task::init();
Classes\Mention\Comment::init();

add_filter( 'rest_comment_collection_params', 'zenboard_task_comment_query_params' );

add_filter( 'rest_comment_query', 'zenboard_task_comment_query', 10, 2 );

add_action( 'zenboard/task/mentioned', 'zenboard_task_mention_notification', 10, 2 );
add_action( 'zenboard/task_comment/mentioned', 'zenboard_task_comment_mention_notification', 10, 2 );

add_action( 'zenboard/card/user_assigned', 'zenboard_add_card_users_activity', 10, 2  );
add_action( 'zenboard/card/user_removed', 'zenboard_remove_card_users_activity', 10, 2  );
add_action( 'zenboard/card/created', 'zenboard_card_created', 10, 1  );