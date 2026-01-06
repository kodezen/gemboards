<?php
/**
 * @var string $avatar_url
 * @var string $user_display_name
 * @var string $project_title
 * @var string $invitation_link
 */

use GemBoards\Utils\Helper;

if ( ! defined( 'ABSPATH' ) ) {
    exit;
} // if accessed directly, exit

ob_start();
?>
    <div class="gemboards_email_content_left">
        <img src="<?php echo esc_url( $avatar_url ); ?>"
             alt="<?php echo esc_attr( $user_display_name ); ?>" class="gemboards-avatar">
    </div>
    <div class="gemboards_email_content_right">
        <p class="gemboards_user_name"><?php echo esc_html( $user_display_name ); ?></p>
        <p class="gemboards_email_details">
            <?php
            echo esc_html( sprintf(
            // translators: %s: Board title
                    __( 'has invited you to join project: %s', 'gemboards' ), $project_title ) ); ?>
        </p>
        <div class="gemboards_invitation_button">
            <a style="background: none; text-decoration: none; color: #FFF" target="_blank"
               href="<?php echo esc_url( $invitation_link ); ?>"><?php esc_html_e( 'Join Project', 'gemboards' ); ?></a>
        </div>
        <p class="gemboards_email_details gemboards_invite_error">
            <?php
            esc_html_e( "If you're having trouble clicking the \"Join Project\" button, copy and paste the URL below into your web browser:", 'gemboards' )
            ?>
        </p>
        <p class="gemboards_email_details"><?php echo esc_url( $invitation_link ); ?></p>
    </div>
<?php
Helper::get_template( 'emails/template.php', [
        'content' => ob_get_clean(),
] );
