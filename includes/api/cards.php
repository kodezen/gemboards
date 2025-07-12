<?php

namespace ZenBoards\API;

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly
}

class Cards
{
    public static function init()
    {
        add_action('rest_api_init', [CardRestField::class, 'register']);
    }
}
