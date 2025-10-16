<?php
namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) exit;

class Admin {
	public static function init() {
		$self = new self();
		add_action( 'admin_menu', [ $self, 'register_menu' ] );
	}
	const OPTION = 'zenboards_options';

	public function register_menu() {
        $icon_url = ZENBOARDS_PLUGIN_ROOT_URI . 'assets/images/logo.svg';
		add_menu_page(
			__( 'ZenBoards', 'zenboards' ),
			'ZenBoards',
			'manage_options',
			'zenboards-settings',
			[ $this, 'render_dashboard' ],
            $icon_url,
			26
		);
	}
    public function register() {
		register_setting( 'zenboards_group', self::OPTION, [
			'type'              => 'array',
			'sanitize_callback' => [ $this, 'sanitize' ],
			'default'           => [
				'logo_id'        => 0,
				'title'          => 'My Boad Nmae',
				'path'           => '/workspace',
				'access'         => 'everyone', // everyone|loggedin|role
				'allowed_role'   => 'subscriber',
				'load_entire'    => 0,
				'enable_socket'  => 0,
				'position'       => 'top-right',
			],
		] );
	}
    public function sanitize( $input ) {
		return [
			'logo_id'        => absint( $input['logo_id'] ?? 0 ),
			'title'          => sanitize_text_field( $input['title'] ?? '' ),
			'path'           => sanitize_text_field( $input['path'] ?? '' ),
			'access'         => in_array( $input['access'] ?? 'everyone', ['everyone','loggedin','role'], true ) ? $input['access'] : 'everyone',
			'allowed_role'   => sanitize_text_field( $input['allowed_role'] ?? 'subscriber' ),
			'load_entire'    => ! empty( $input['load_entire'] ) ? 1 : 0,
			'enable_socket'  => ! empty( $input['enable_socket'] ) ? 1 : 0,
			'position'       => in_array( $input['position'] ?? 'top-right', ['top-right','top-left','bottom-right','bottom-left'], true ) ? $input['position'] : 'top-right',
		];
	}


	public function render_dashboard() {
	if ( ! current_user_can( 'manage_options' ) ) return;
		$opt = get_option( self::OPTION );
		$logo_id = (int) ( $opt['logo_id'] ?? 0 );
		$logo    = $logo_id ? wp_get_attachment_image_url( $logo_id, 'medium' ) : '';
		?>
		<div class="wrap zen-wrap">
			<h1 style="display:flex;align-items:center;gap:10px;">
				<span class="dashicons dashicons-screenoptions" style="font-size:28px;"></span>
				<?php esc_html_e('My Zenboards Settings','zenboards'); ?>
			</h1>

			<div class="zen-actions">
				<form method="post" action="options.php" id="zenboards-save-top">
					<?php settings_fields( 'zenboards_group' ); ?>
					<input type="hidden" name="<?php echo esc_attr( self::OPTION ); ?>[noop]" value="1"/>
					<?php submit_button( __( 'Save changes', 'zenboards' ), 'primary', 'submit', false ); ?>
				</form>
			</div>

			<form method="post" action="options.php">
				<?php settings_fields( 'zenboards_group' ); ?>
				<div class="zen-card">
					<div class="zen-row">
						<div>
							<div class="zen-field">
								<label class="zen-label"><?php _e('Site logo','zenboards'); ?></label>
								<p class="zen-help"><?php _e('Upload logo with recommended 180×180px size.','zenboards'); ?></p>
								<input type="hidden" id="zen_logo_id" name="<?php echo self::OPTION; ?>[logo_id]" value="<?php echo esc_attr( $logo_id ); ?>">
								<button id="zen-logo-pick" type="button" class="button button-primary"><?php _e('Change','zenboards'); ?></button>
							</div>

							<div class="zen-field">
								<label class="zen-label"><?php _e('Board title','zenboards'); ?></label>
								<input type="text" class="regular-text" name="<?php echo self::OPTION; ?>[title]" value="<?php echo esc_attr( $opt['title'] ?? 'My Board Name' ); ?>">
								<p class="zen-help"><?php _e('This title will appear in meta tags and email notifications.','zenboards'); ?></p>
							</div>

							<div class="zen-field">
								<label class="zen-label"><?php _e('Board path','zenboards'); ?></label>
								<input type="text" class="regular-text" name="<?php echo self::OPTION; ?>[path]" value="<?php echo esc_attr( $opt['path'] ?? '/Board' ); ?>">
								<p class="zen-help"><?php _e('This path will be used for your portal URL.','zenboards'); ?></p>
							</div>

							<div class="zen-field">
								<label class="zen-label"><?php _e('Portal access settings','zenboards'); ?></label>
								<p class="zen-help"><?php _e('Who can access the portal.','zenboards'); ?></p>
								<label><input type="radio" name="<?php echo self::OPTION; ?>[access]" value="everyone" <?php checked( ($opt['access'] ?? 'everyone'), 'everyone'); ?>> <?php _e('Everyone','zenboards'); ?></label>
								&nbsp;&nbsp;
								<label><input type="radio" name="<?php echo self::OPTION; ?>[access]" value="loggedin" <?php checked( ($opt['access'] ?? ''), 'loggedin'); ?>> <?php _e('Only logged in members','zenboards'); ?></label>
								&nbsp;&nbsp;
								<label><input type="radio" name="<?php echo self::OPTION; ?>[access]" value="role" <?php checked( ($opt['access'] ?? ''), 'role'); ?>> <?php _e('Only selected user role','zenboards'); ?></label>
								&nbsp;
								<select name="<?php echo self::OPTION; ?>[allowed_role]">
									<?php
									global $wp_roles;
									foreach ( $wp_roles->roles as $key => $role ) {
										printf('<option value="%s" %s>%s</option>', esc_attr($key), selected(($opt['allowed_role'] ?? 'subscriber'), $key, false), esc_html($role['name']));
									}
									?>
								</select>
							</div>

						</div>

					</div>
				</div>

				<br>



				<?php submit_button( __( 'Save changes', 'zenboards' ) ); ?>
			</form>
		</div>
		<?php	}}