<?php

namespace ZenBoards;

use ZenBoards\Ajax\Board;
use ZenBoards\Ajax\BoardMembers;
use ZenBoards\Ajax\Card;
use ZenBoards\Ajax\CardMembers;
use ZenBoards\Ajax\Columns;
use ZenBoards\Classes\Orm\DB;
use ZenBoards\Models\Board as ModelsBoard;
use ZenBoards\WpOrm\DB as OrmDB;

if( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

class Ajax {

    public static function init(): void {
        $self = new self();
        $self->dispatch_hooks();
    }

    private function dispatch_hooks(): void {
        ( new Board() )->dispatch_actions();
        ( new Card() )->dispatch_actions();
        ( new Columns() )->dispatch_actions();
        ( new BoardMembers() )->dispatch_actions();
        ( new CardMembers() )->dispatch_actions();
    }
}
