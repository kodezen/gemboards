<?php
namespace ZenBoards\Classes\Mention;
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

class Board extends  Base\Mention {
	protected string $type = 'board';
}
