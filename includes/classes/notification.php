<?php
namespace ZenBoards\Classes;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
use Exception;
use ZenBoards\WpOrm\DB;
use ZenBoards\Utils\Helper;
class Notification {
	private ?int $notification_id = null;
	private ?int $board_id        = null;
	private ?int $task_id         = null;
	private ?int $object_id       = null;
	private string $object_type;
	private string $event_type;
	private ?string $message = null;
	private array $payload   = [];
	private array $to_users  = [];
	private ?int $from_user  = null;

	public function __construct(
		string $event_type,
		string $object_type,
		string $message
	) {
		$this->event_type  = $event_type;
		$this->object_type = $object_type;
		$this->message     = $message;
	}

	public function set_type(
		?string $event_type = null,
		?string $object_type = null,
		?string $message = null
	) {
		$this->event_type  = is_null( $event_type ) ? $this->event_type : $event_type;
		$this->object_type = is_null( $object_type ) ? $this->object_type : $object_type;
		$this->message     = is_null( $message ) ? $this->message : $message;
	}

	public function set_ref(
		?int $board_id = null,
		?int $task_id = null,
		?int $object_id = null
	) : self {
		$this->board_id  = $board_id;
		$this->task_id   = $task_id;
		$this->object_id = $object_id;
		return $this;
	}

	public function set_payload( array $payload ) : self {
		$this->payload = array_merge( $this->payload, $payload );
		return $this;
	}

	public function from_user( int $id ) : self {
		$this->from_user = $id;
		return $this;
	}

	public function to_users( array $ids ) : self {
		if ( empty( $ids ) ) {
			throw new Exception( esc_html__( 'To user id[s] is empty', 'zenboards' ) );
		}
		$this->to_users = array_column(
			( new DB( 'users' ) )
				->select( [ 'ID' ] )
				->whereIn( 'ID',  $ids )
				->get()
				->toArray(),
			'ID'
		);

		if ( empty( $this->to_users ) ) {
			throw new Exception( esc_html__( 'Invalid to user id[s]', 'zenboards' ) );
		}
		return $this;
	}

	public function to_users_by_username( array $usernames ) : self {
		if ( empty( $usernames ) ) {
			throw new Exception( esc_html__( 'To user id[s] is empty', 'zenboards' ) );
		}
		$this->to_users = array_column(
			( new DB( 'users' ) )
				->select( [ 'ID' ] )
				->whereIn( 'user_login',  $usernames )
				->get()
				->toArray(),
			'ID'
		);

		if ( empty( $this->to_users ) ) {
			throw new Exception( esc_html__( 'Invalid to user id[s]', 'zenboards' ) );
		}
		return $this;
	}

	public function send() : bool {
		$data = [
			'from_user_id' => $this->from_user,
			'board_id'     => $this->board_id,
			'task_id'      => $this->task_id,
			'object_id'    => $this->object_id,
			'object_type'  => $this->object_type,
			'event_type'   => $this->event_type,
			'message'      => $this->message,
			'meta'         => wp_json_encode( $this->payload ),
		];

		$id = $this->notification_id;
		if ( empty( $this->notification_id  ) ) {
			$id = ( new DB( Helper::BOARDS_NOTIFICATION_TABLE ) )
				->insert( $data );
			if ( false === $id ) {
				return false;
			}
		} else {
			$is_updated = ( new DB( Helper::BOARDS_NOTIFICATION_TABLE ) )
				->where( 'id', '=', $id )
				->update( $data );
			if ( false === $is_updated ) {
				return false;
			}
		}

		foreach ( $this->to_users as $to_user ) {
			( new DB( Helper::BOARDS_NOTIFIED_USER_TABLE ) )
				->insert( [
					'to_user_id'      => $to_user,
					'notification_id' => $id,
				] );
		}

		return true;
	}

	public static function by_id( int $id ) : self {
		$data = ( new DB( Helper::BOARDS_NOTIFICATION_TABLE ) )
				->select( [ '*' ] )
				->where( 'id', '=', $id )
				->first()
				->toArray();
		if ( empty( $data ) ) {
			throw new Exception( esc_html__( 'Invalid notification  id', 'zenboards' ) );
		}

		$ins                  = new static( $data['event_type'], $data['object_type'], $data['message'] );
		$ins->notification_id = $id;
		$ins->set_ref( $data['board_id'], $data['task_id'], $data['object_id'] );
		$ins->from_user( $data['from_user_id'] );
		$ins->set_payload( json_decode( $data['meta'], true ) );
		return $ins;
	}

	public function exclude_users( array $ids ) : bool {
		if ( empty( $this->notification_id  ) ) {
			throw new Exception( esc_html__( 'Invalid notification  id', 'zenboards' ) );
		}
		return ( new DB( Helper::BOARDS_NOTIFIED_USER_TABLE ) )
			->where( 'notification_id', '=', $this->notification_id )
			->whereIn( 'to_user_id',  $ids )
			->delete();
	}

	public function delete() : bool {
		if ( empty( $this->notification_id  ) ) {
			throw new Exception( esc_html__( 'Invalid notification  id', 'zenboards' ) );
		}
		$is_deleted = ( new DB( Helper::BOARDS_NOTIFICATION_TABLE ) )
				->where( 'id', '=', $this->notification_id )
				->delete();
		if ( $is_deleted ) {
			( new DB( Helper::BOARDS_NOTIFIED_USER_TABLE ) )
				->where( 'notification_id', '=', $this->notification_id )
				->delete();
		}
		return $is_deleted;
	}
}
