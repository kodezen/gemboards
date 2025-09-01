<?php
namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

Classes\Mention\Task::init();
Classes\Mention\Comment::init();

add_filter( 'rest_comment_collection_params', 'zenboard_task_comment_query_params' );

add_filter( 'rest_comment_query', 'zenboard_task_comment_query', 10, 2 );

add_filter( 'zenboard/task/mentioned', 'zenboard_task_mention_notification', 10, 2 );
add_filter( 'zenboard/task_comment/mentioned', 'zenboard_task_comment_mention_notification', 10, 2 );

