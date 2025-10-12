<?php

namespace ZenBoards;

use ZenBoards\Ajax\Auth;
use ZenBoards\Ajax\Board;
use ZenBoards\Ajax\BoardMembers;
use ZenBoards\Ajax\Card;
use ZenBoards\Ajax\Checklist;
use ZenBoards\Ajax\Columns;
use ZenBoards\Ajax\Folder;
use ZenBoards\Ajax\Project;
use ZenBoards\Ajax\Setting;
use ZenBoards\Ajax\Tasks;
use ZenBoards\Ajax\Taxonomy;

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly.
}

class Ajax
{

    public static function init(): void
    {
        $self = new self();
        $self->dispatch_hooks();
    }

    private function dispatch_hooks(): void {
        ( new Board() )->dispatch_actions();
        ( new Card() )->dispatch_actions();
        ( new Columns() )->dispatch_actions();
        ( new BoardMembers() )->dispatch_actions();
        ( new Tasks() )->dispatch_actions();
        ( new Taxonomy() )->dispatch_actions();
        ( new Checklist() )->dispatch_actions();
        ( new Folder() )->dispatch_actions();
        ( new Project() )->dispatch_actions();
        ( new Setting() )->dispatch_actions();
        ( new Auth() )->dispatch_actions();
    }
}
