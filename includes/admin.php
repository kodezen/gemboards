<?php
namespace ZenBoards;

if ( ! defined( 'ABSPATH' ) ) exit;

class Admin {
	public static function init() {
		$self = new self();
		add_action( 'admin_menu', [ $self, 'register_menu' ] );
	}
	const OPTION = 'zenboard_settings';

	public function register_menu() {
        $icon_url = ZENBOARDS_PLUGIN_ROOT_URI . 'assets/images/logo.svg';
		add_menu_page(
			__( 'ZenBoards', 'zenboards' ),
			'ZenBoards',
			'manage_options',
			'zenboard_settings',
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
				'access'         => 'everyone',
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

		$opt     = get_option( self::OPTION );
		$logo_id = (int) ( $opt['logo_id'] ?? 0 );
		$logo    = $logo_id ? wp_get_attachment_image_url( $logo_id, 'medium' ) : '';

		?>
		<div class="wrap">
			<h1><?php esc_html_e('My ZenBoards Settings','zenboards'); ?></h1>

			<form method="post" action="options.php">
				<?php settings_fields( 'zenboards_group' ); ?>

				<table class="form-table" role="presentation">
					<tr>
						<th scope="row"><label for="zen_logo_id"><?php _e('Site logo','zenboards'); ?></label></th>
						<td>
							<input type="hidden" id="zen_logo_id" name="<?php echo self::OPTION; ?>[logo_id]" value="<?php echo esc_attr( $logo_id ); ?>">
							<?php if ( $logo ): ?>
								<img src="<?php echo esc_url( $logo ); ?>" alt="" style="max-width:80px;border-radius:8px;display:block;margin-bottom:8px;">
							<?php endif; ?>
							<button type="button" class="button" id="zenboards-pick-logo"><?php _e('Choose logo','zenboards'); ?></button>
						</td>
					</tr>

					<tr>
						<th scope="row"><label for="zb_title"><?php _e('Board title','zenboards'); ?></label></th>
						<td><input id="zb_title" type="text" class="regular-text" name="<?php echo self::OPTION; ?>[title]" value="<?php echo esc_attr( $opt['title'] ?? '' ); ?>"></td>
					</tr>

					<tr>
						<th scope="row"><label for="zb_path"><?php _e('Board path','zenboards'); ?></label></th>
						<td><input id="zb_path" type="text" class="regular-text" name="<?php echo self::OPTION; ?>[path]" value="<?php echo esc_attr( $opt['path'] ?? '' ); ?>"></td>
					</tr>

					<tr>
						<th scope="row"><?php _e('Portal access','zenboards'); ?></th>
						<td>
							<label><input type="radio" name="<?php echo self::OPTION; ?>[access]" value="everyone" <?php checked( ($opt['access'] ?? 'everyone'),'everyone'); ?>> <?php _e('Everyone','zenboards'); ?></label><br>
							<label><input type="radio" name="<?php echo self::OPTION; ?>[access]" value="loggedin" <?php checked( ($opt['access'] ?? ''),'loggedin'); ?>> <?php _e('Only logged in members','zenboards'); ?></label><br>
							<label><input type="radio" name="<?php echo self::OPTION; ?>[access]" value="role" <?php checked( ($opt['access'] ?? ''),'role'); ?>> <?php _e('Only selected role','zenboards'); ?></label>
							<select name="<?php echo self::OPTION; ?>[allowed_role]">
								<?php
								global $wp_roles;
								foreach ( $wp_roles->roles as $key => $role ) {
									printf( '<option value="%s" %s>%s</option>',
										esc_attr( $key ),
										selected( ($opt['allowed_role'] ?? 'subscriber'), $key, false ),
										esc_html( $role['name'] )
									);
								}
								?>
							</select>
						</td>
					</tr>
				</table>

				<?php submit_button( __( 'Save changes', 'zenboards' ) ); ?>
			</form>
		</div>

		<script>
		// Simple media uploader for logo
		(function($){
			$('#zenboards-pick-logo').on('click', function(e){
				e.preventDefault();
				if (!wp || !wp.media) return;
				var frame = wp.media({ title: 'Select logo', button: { text: 'Use logo' }, multiple: false });
				frame.on('select', function(){
					var a = frame.state().get('selection').first().toJSON();
					$('#zen_logo_id').val(a.id).trigger('change');
					location.reload(); 
				frame.open();
			});
		})(jQuery);
		</script>
		<?php
	}
}