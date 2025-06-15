<?php

namespace ZenBoards\Classes\Exception;

if (!defined('ABSPATH')) {
    exit;
}

use Exception;
use WP_Error;

/**
 * WordPress Error compatible exception handler.
 *
 * @since 1.0.0
 */
class ZenboardsException extends Exception {
    /** @var string */
    protected string $wp_code = '';

    /** @var array<mixed> */
    protected array $data = [];

    /**
     * Constructor.
     *
     * @param string         $message  Error message
     * @param string         $wp_code  WordPress error code
     * @param mixed         $data     Additional error data
     * @param int           $code     Exception code
     * @param Exception|null $previous Previous exception
     */
    public function __construct(
        string $message,
        string $wp_code = '',
        $data = null,
        int $code = 0,
        ?Exception $previous = null
    ) {
        parent::__construct($message, $code, $previous);

        $this->wp_code = $wp_code ?: str_replace(__NAMESPACE__, '', __CLASS__);
        $this->data = is_array($data) ? $data : [];

        if (empty($this->data['status'])) {
            $this->data['status'] = $code ?: 500;
        }
    }

    /**
     * Get WordPress error code.
     *
     * @return string
     */
    public function getWpCode(): string {
        return $this->wp_code;
    }

    /**
     * Get error data.
     *
     * @param string|null $key Specific data key to retrieve
     * @return mixed
     */
    public function getData(?string $key = null) {
        if ($key === null) {
            return $this->data;
        }

        return $this->data[$key] ?? null;
    }

    /**
     * Set error data.
     *
     * @param array<mixed> $data
     * @return self
     */
    public function setData(array $data): self {
        $this->data = $data;
        return $this;
    }

    /**
     * Add error data.
     *
     * @param string $key
     * @param mixed $value
     * @return self
     */
    public function addData(string $key, $value): self {
        $this->data[$key] = $value;
        return $this;
    }

    /**
     * Convert to WordPress Error object.
     *
     * @return WP_Error
     */
    public function toWpError(): WP_Error {
        return new WP_Error($this->wp_code, $this->getMessage(), $this->data);
    }

    /**
     * Create instance from WordPress Error object.
     *
     * @param WP_Error $wp_error
     * @return self
     */
    public static function fromWpError(WP_Error $wp_error): self {
        return new self(
            $wp_error->get_error_message(),
            $wp_error->get_error_code(),
            $wp_error->get_error_data()
        );
    }
}
