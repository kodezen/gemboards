<?php

namespace ZenBoards;

if (! defined('ABSPATH')) {
    exit;
}

use ZenBoards\Classes\Role;
use ZenBoards\Utils\Helper;

class Installer
{
    public static function init()
    {
        $self = new self();
        Database::create_initial_custom_table();
        $self->add_role();
    }
    public function add_role()
    {
        Role::add_member_role();
        Role::add_manager_role();
    }
}
