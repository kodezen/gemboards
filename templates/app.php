<?php 
    if (!is_user_logged_in()) {
        wp_safe_redirect(home_url('/'));
        exit;
    }
?>
<!DOCTYPE html>
<html>
<head>
    <title>Workspace</title>
    <?php wp_head(); ?>
</head>
<body>
    
    <div id="ZenBoardsAppElement" class="zenboards-app-element"></div>

    <?php wp_footer(); ?>
</body>
</html>
