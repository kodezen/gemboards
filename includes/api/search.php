<?php

namespace ZenBoards\API;

use WP_REST_Controller;
use WP_REST_Server;
use WP_REST_Request;
use WP_Error;
use stdClass;
use ZenBoards\WpOrm\DB;
use ZenBoards\Utils\Helper;


if (! defined('ABSPATH')) {
    exit;
}
class Search extends WP_REST_Controller
{
    public static function init()
    {
        $self = new self();
        $self->namespace = 'zenboards/v1';
        $self->rest_base = 'search';
        add_action('rest_api_init', [$self, 'register_routes']);
    }

    public function register_routes()
    {
        register_rest_route(
            $this->namespace,
            '/' . $this->rest_base,
            [
                [
                    'methods'             => WP_REST_Server::READABLE,
                    'callback'            => [$this, 'get_items'],
                    'permission_callback' => 'is_user_logged_in',
                    'args'                => [
                        'q' => [
                            'type'        => 'string',
                            'required'    => false,
                            'description' => __('Search query parameter', 'zenboards'),
                        ],
                    ],
                ],
            ]
        );

    }

    public function get_items(  $request ) {
        global $wpdb;
        $search   = $request->get_param( 'q' );
        if ( empty( $search ) ) {
            return rest_ensure_response( [] );
        }
        $column_table = $wpdb->prefix . Helper::BOARD_COLUMN_TABLE_NAME;
        $card_table   = $wpdb->prefix . Helper::BOARD_CARD_TABLE_NAME;
        $task_cpt     = Helper::BOARD_TASK_POST_TYPE;

        $results = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT * FROM (
                    (
                        SELECT c.id, c.board_id, c.title as title, 'card' AS type, '{}' as card
                        FROM {$column_table} c 
                            WHERE c.title LIKE %s
                            LIMIT 10
                    )
                    UNION
                    (SELECT p.ID as id, cr.board_id, p.post_title AS name, 'task' AS type,
                        (
                            SELECT JSON_OBJECT('id', c1.id, 'board_id', c1.board_id, 'title', c1.title )
                                FROM {$column_table} c1
                                JOIN {$card_table} cr1 
                                    ON cr1.task_id = p.ID AND cr1.column_id = c1.id
                                WHERE cr.task_id = p.ID LIMIT 1
                        ) as card
                        FROM {$wpdb->posts} p
                        LEFT JOIN {$card_table} cr ON cr.task_id = p.ID
                        WHERE 
                            p.post_type = %s AND
                            p.post_title LIKE %s
                            LIMIT 10
                    )
                 ) s ORDER BY s.id DESC",
                 "%{$search}%",
                 $task_cpt,
                 "%{$search}%",
            )
        );
        return rest_ensure_response( 
            array_map(
                function( stdClass $rec ) : stdClass {
                    $rec->id       = absint( $rec->id );
                    $rec->board_id = absint( $rec->board_id );
                    $rec->card     = json_decode( $rec->card, true );
                    return $rec;
                },
                $results
            ) 
        );
    }

}
