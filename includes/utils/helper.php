<?php

namespace ZenBoards\Utils;

if (! defined('ABSPATH')) {
    exit;
}

class Helper
{
    const BOARDS_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_boards';
    const BOARD_CARD_TABLE_NAME =  ZENBOARDS_PLUGIN_SLUG . '_cards';
    const BOARD_CARD_ASSIGNEES_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_card_assignees';
    const BOARD_COLUMN_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_columns';
    const BOARD_SPRINTS_TABLE_NAME = ZENBOARDS_PLUGIN_SLUG . '_sprints';

    public static function is_valid_site_url(string $url): bool
    {
        return str_starts_with($url, get_option('siteurl'));
    }
}
