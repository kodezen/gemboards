<?php

namespace ZemBoards;

use ZemBoards\Ajax\Auth;
use ZemBoards\Ajax\Board;
use ZemBoards\Ajax\BoardMembers;
use ZemBoards\Ajax\Card;
use ZemBoards\Ajax\Columns;
use ZemBoards\Ajax\Folder;
use ZemBoards\Ajax\Project;
use ZemBoards\Ajax\Setting;
use ZemBoards\Ajax\Tasks;
use ZemBoards\Ajax\Taxonomy;

if ( ! defined('ABSPATH') ) {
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
		( new Tasks() )->dispatch_actions();
		( new Taxonomy() )->dispatch_actions();
		( new Folder() )->dispatch_actions();
		( new Project() )->dispatch_actions();
		( new Setting() )->dispatch_actions();
		( new Auth() )->dispatch_actions();
	}
}
