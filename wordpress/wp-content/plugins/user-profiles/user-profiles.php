<?php
/**
 * Plugin Name: User Profiles
 * Plugin URI: https://yourwebsite.com/user-profiles
 * Description: A Gutenberg-enabled plugin for managing user profiles with beautiful React UI, admin dashboard, and user account dropdown.
 * Version: 1.0.0
 * Author: Your Name
 * Author URI: https://yourwebsite.com
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: user-profiles
 * Domain Path: /languages
 * Requires at least: 5.0
 * Tested up to: 6.4
 * Requires PHP: 7.4
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('USER_PROFILES_VERSION', '1.0.0');
define('USER_PROFILES_PLUGIN_URL', plugin_dir_url(__FILE__));
define('USER_PROFILES_PLUGIN_PATH', plugin_dir_path(__FILE__));

/**
 * Main User Profiles Plugin Class
 */
class UserProfilesPlugin {
    
    public function __construct() {
        add_action('init', array($this, 'init'));
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_frontend_scripts'));
        add_action('admin_enqueue_scripts', array($this, 'enqueue_admin_scripts'));
        add_action('wp_footer', array($this, 'add_account_dropdown'));
        add_action('wp_ajax_get_user_profile', array($this, 'ajax_get_user_profile'));
        add_action('wp_ajax_nopriv_get_user_profile', array($this, 'ajax_get_user_profile'));
        
        // Hide WordPress default admin bar for logged-in users on frontend
        add_action('wp_head', array($this, 'hide_wp_admin_bar'));
        add_action('wp_enqueue_scripts', array($this, 'hide_wp_admin_bar_styles'));
    }
    
    /**
     * Initialize the plugin
     */
    public function init() {
        // Load text domain for translations
        load_plugin_textdomain('user-profiles', false, dirname(plugin_basename(__FILE__)) . '/languages');
        
        // Register Gutenberg block
        register_block_type('user-profiles/user-profile', array(
            'editor_script' => 'user-profiles-block-editor',
            'editor_style' => 'user-profiles-block-editor-style',
            'style' => 'user-profiles-block-style',
            'render_callback' => array($this, 'render_user_profile_block'),
        ));
        
        // Disable WordPress admin bar for logged-in users on frontend if setting is enabled
        $hide_admin_bar = get_option('user_profiles_hide_admin_bar', 1);
        if ($hide_admin_bar && is_user_logged_in() && !is_admin()) {
            add_filter('show_admin_bar', '__return_false');
        }
    }
    
    /**
     * Add admin menu for user management
     */
    public function add_admin_menu() {
        add_menu_page(
            __('User Profiles', 'user-profiles'),
            __('User Profiles', 'user-profiles'),
            'manage_options',
            'user-profiles',
            array($this, 'admin_page'),
            'dashicons-groups',
            30
        );
        
        // Add settings submenu
        add_submenu_page(
            'user-profiles',
            __('Settings', 'user-profiles'),
            __('Settings', 'user-profiles'),
            'manage_options',
            'user-profiles-settings',
            array($this, 'settings_page')
        );
    }
    
    /**
     * Render admin page
     */
    public function admin_page() {
        ?>
        <div class="wrap">
            <h1><?php _e('User Profiles Management', 'user-profiles'); ?></h1>
            <div id="user-profiles-admin"></div>
        </div>
        <?php
    }
    
    /**
     * Render settings page
     */
    public function settings_page() {
        // Handle form submission
        if (isset($_POST['submit'])) {
            $hide_admin_bar = isset($_POST['hide_admin_bar']) ? 1 : 0;
            update_option('user_profiles_hide_admin_bar', $hide_admin_bar);
            echo '<div class="notice notice-success"><p>Settings saved!</p></div>';
        }
        
        $hide_admin_bar = get_option('user_profiles_hide_admin_bar', 1);
        ?>
        <div class="wrap">
            <h1><?php _e('User Profiles Settings', 'user-profiles'); ?></h1>
            <form method="post" action="">
                <table class="form-table">
                    <tr>
                        <th scope="row"><?php _e('Hide WordPress Admin Bar', 'user-profiles'); ?></th>
                        <td>
                            <label>
                                <input type="checkbox" name="hide_admin_bar" value="1" <?php checked($hide_admin_bar, 1); ?>>
                                <?php _e('Hide the default WordPress admin bar on frontend and use our custom account dropdown instead', 'user-profiles'); ?>
                            </label>
                            <p class="description">
                                <?php _e('When enabled, the WordPress admin bar will be hidden on the frontend and replaced with our custom account dropdown.', 'user-profiles'); ?>
                            </p>
                        </td>
                    </tr>
                </table>
                <?php submit_button(); ?>
            </form>
        </div>
        <?php
    }
    
    /**
     * Enqueue frontend scripts
     */
    public function enqueue_frontend_scripts() {
        if (is_user_logged_in()) {
            wp_enqueue_script(
                'user-profiles-frontend',
                USER_PROFILES_PLUGIN_URL . 'build/frontend.js',
                array('react', 'react-dom'),
                USER_PROFILES_VERSION,
                true
            );
            
            wp_enqueue_style(
                'user-profiles-frontend-style',
                USER_PROFILES_PLUGIN_URL . 'build/frontend.css',
                array(),
                USER_PROFILES_VERSION
            );
            
            // Localize script for AJAX
            wp_localize_script('user-profiles-frontend', 'userProfilesAjax', array(
                'ajaxUrl' => admin_url('admin-ajax.php'),
                'nonce' => wp_create_nonce('user_profiles_nonce'),
                'currentUserId' => get_current_user_id(),
                'currentUser' => wp_get_current_user()->data
            ));
        }
    }
    
    /**
     * Enqueue admin scripts
     */
    public function enqueue_admin_scripts($hook) {
        if ($hook === 'toplevel_page_user-profiles') {
            wp_enqueue_script(
                'user-profiles-admin',
                USER_PROFILES_PLUGIN_URL . 'build/admin.js',
                array('react', 'react-dom'),
                USER_PROFILES_VERSION,
                true
            );
            
            wp_enqueue_style(
                'user-profiles-admin-style',
                USER_PROFILES_PLUGIN_URL . 'build/admin.css',
                array(),
                USER_PROFILES_VERSION
            );
            
            // Localize script for AJAX
            wp_localize_script('user-profiles-admin', 'userProfilesAjax', array(
                'ajaxUrl' => admin_url('admin-ajax.php'),
                'nonce' => wp_create_nonce('user_profiles_nonce')
            ));
        }
    }
    
    /**
     * Add account dropdown to frontend
     */
    public function add_account_dropdown() {
        if (is_user_logged_in()) {
            ?>
            <div id="user-profiles-account-dropdown"></div>
            <?php
        }
    }
    
    /**
     * Hide WordPress admin bar for logged-in users on frontend
     */
    public function hide_wp_admin_bar() {
        $hide_admin_bar = get_option('user_profiles_hide_admin_bar', 1);
        if ($hide_admin_bar && is_user_logged_in() && !is_admin()) {
            ?>
            <style>
                #wpadminbar {
                    display: none !important;
                }
                html {
                    margin-top: 0 !important;
                }
                body.admin-bar {
                    padding-top: 0 !important;
                }
            </style>
            <?php
        }
    }
    
    /**
     * Hide WordPress admin bar styles
     */
    public function hide_wp_admin_bar_styles() {
        $hide_admin_bar = get_option('user_profiles_hide_admin_bar', 1);
        if ($hide_admin_bar && is_user_logged_in() && !is_admin()) {
            // Remove WordPress admin bar styles
            wp_dequeue_style('admin-bar');
            wp_deregister_style('admin-bar');
            
            // Add custom styles to ensure proper spacing
            wp_add_inline_style('user-profiles-frontend-style', '
                #wpadminbar {
                    display: none !important;
                }
                html {
                    margin-top: 0 !important;
                }
                body.admin-bar {
                    padding-top: 0 !important;
                }
                body {
                    padding-top: 0 !important;
                }
            ');
        }
    }
    
    /**
     * AJAX handler for getting user profile
     */
    public function ajax_get_user_profile() {
        check_ajax_referer('user_profiles_nonce', 'nonce');
        
        $user_id = intval($_POST['user_id']);
        
        if (!$user_id) {
            wp_die('Invalid user ID');
        }
        
        // Get user data from JSONPlaceholder API
        $response = wp_remote_get("https://jsonplaceholder.typicode.com/users/{$user_id}");
        
        if (is_wp_error($response)) {
            wp_die('Failed to fetch user data');
        }
        
        $user_data = json_decode(wp_remote_retrieve_body($response), true);
        
        wp_send_json_success($user_data);
    }
    
    /**
     * Render user profile block
     */
    public function render_user_profile_block($attributes) {
        $user_id = isset($attributes['userId']) ? intval($attributes['userId']) : 0;
        
        if (!$user_id) {
            return '<p>' . __('Please select a user to display their profile.', 'user-profiles') . '</p>';
        }
        
        ob_start();
        ?>
        <div class="user-profile-block" data-user-id="<?php echo esc_attr($user_id); ?>">
            <!-- React component will render here -->
        </div>
        <?php
        return ob_get_clean();
    }
}

// Initialize the plugin
new UserProfilesPlugin();
