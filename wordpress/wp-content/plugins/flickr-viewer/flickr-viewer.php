<?php
/**
 * Plugin Name: Flickr Viewer
 * Plugin URI: https://github.com/your-username/flickr-viewer
 * Description: A Gutenberg block that displays Flickr photos with search functionality. Embed beautiful Flickr photo galleries directly into your posts and pages.
 * Version: 1.0.0
 * Author: Your Name
 * Author URI: https://yourwebsite.com
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: flickr-viewer
 * Domain Path: /languages
 * Requires at least: 5.0
 * Tested up to: 6.8
 * Requires PHP: 7.4
 * Network: false
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('FLICKR_VIEWER_VERSION', '1.0.0');
define('FLICKR_VIEWER_PLUGIN_URL', plugin_dir_url(__FILE__));
define('FLICKR_VIEWER_PLUGIN_PATH', plugin_dir_path(__FILE__));
define('FLICKR_VIEWER_PLUGIN_BASENAME', plugin_basename(__FILE__));

/**
 * Main Flickr Viewer Plugin Class
 */
class FlickrViewerPlugin {
    
    /**
     * Plugin instance
     */
    private static $instance = null;
    
    /**
     * Get plugin instance
     */
    public static function get_instance() {
        if (null === self::$instance) {
            self::$instance = new self();
        }
        return self::$instance;
    }
    
    /**
     * Constructor
     */
    private function __construct() {
        add_action('init', array($this, 'init'));
        add_action('enqueue_block_editor_assets', array($this, 'enqueue_block_editor_assets'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_frontend_assets'));
        add_action('plugins_loaded', array($this, 'load_textdomain'));
        
        // Shortcode support
        add_shortcode('flickr_gallery', array($this, 'render_shortcode'));
        
        // Activation and deactivation hooks
        register_activation_hook(__FILE__, array($this, 'activate'));
        register_deactivation_hook(__FILE__, array($this, 'deactivate'));
    }
    
    /**
     * Initialize the plugin
     */
    public function init() {
        // Register the Gutenberg block
        $this->register_block();
    }
    
    /**
     * Register the Gutenberg block
     */
    public function register_block() {
        // Check if Gutenberg is available
        if (!function_exists('register_block_type')) {
            return;
        }
        
        register_block_type('flickr-viewer/flickr-gallery', array(
            'editor_script' => 'flickr-viewer-block-editor',
            'editor_style' => 'flickr-viewer-block-editor',
            'style' => 'flickr-viewer-block-frontend',
            'render_callback' => array($this, 'render_flickr_gallery'),
            'attributes' => array(
                'searchTerm' => array(
                    'type' => 'string',
                    'default' => ''
                ),
                'showSearch' => array(
                    'type' => 'boolean',
                    'default' => true
                ),
                'columns' => array(
                    'type' => 'number',
                    'default' => 3
                ),
                'maxImages' => array(
                    'type' => 'number',
                    'default' => 20
                )
            )
        ));
    }
    
    /**
     * Enqueue block editor assets
     */
    public function enqueue_block_editor_assets() {
        wp_enqueue_script(
            'flickr-viewer-block-editor',
            FLICKR_VIEWER_PLUGIN_URL . 'build/block-editor.js',
            array('wp-blocks', 'wp-element', 'wp-editor', 'wp-components', 'wp-i18n'),
            FLICKR_VIEWER_VERSION,
            true
        );
        
        wp_enqueue_style(
            'flickr-viewer-block-editor',
            FLICKR_VIEWER_PLUGIN_URL . 'build/block-editor.css',
            array('wp-edit-blocks'),
            FLICKR_VIEWER_VERSION
        );
        
        // Localize script for translations
        wp_localize_script('flickr-viewer-block-editor', 'flickrViewer', array(
            'apiUrl' => rest_url('flickr-viewer/v1/'),
            'nonce' => wp_create_nonce('wp_rest')
        ));
    }
    
    /**
     * Enqueue frontend assets
     */
    public function enqueue_frontend_assets() {
        wp_enqueue_script(
            'flickr-viewer-frontend',
            FLICKR_VIEWER_PLUGIN_URL . 'build/frontend.js',
            array('wp-element'),
            FLICKR_VIEWER_VERSION,
            true
        );
        
        wp_enqueue_style(
            'flickr-viewer-frontend',
            FLICKR_VIEWER_PLUGIN_URL . 'build/frontend.css',
            array(),
            FLICKR_VIEWER_VERSION
        );
    }
    
    /**
     * Render the Flickr gallery block
     */
    public function render_flickr_gallery($attributes) {
        $search_term = sanitize_text_field($attributes['searchTerm'] ?? '');
        $show_search = $attributes['showSearch'] ?? true;
        $columns = intval($attributes['columns'] ?? 3);
        $max_images = intval($attributes['maxImages'] ?? 20);
        
        return $this->render_flickr_viewer($search_term, $show_search, $columns, $max_images);
    }
    
    /**
     * Render shortcode
     */
    public function render_shortcode($atts) {
        // Parse shortcode attributes
        $atts = shortcode_atts(array(
            'search_term' => '',
            'show_search' => 'true',
            'columns' => '3',
            'max_images' => '20'
        ), $atts, 'flickr_gallery');
        
        // Sanitize and validate attributes
        $search_term = sanitize_text_field($atts['search_term']);
        $show_search = filter_var($atts['show_search'], FILTER_VALIDATE_BOOLEAN);
        $columns = max(1, min(6, intval($atts['columns'])));
        $max_images = max(5, min(50, intval($atts['max_images'])));
        
        return $this->render_flickr_viewer($search_term, $show_search, $columns, $max_images);
    }
    
    /**
     * Common render function for both block and shortcode
     */
    private function render_flickr_viewer($search_term, $show_search, $columns, $max_images) {
        // Generate unique ID for this instance
        $block_id = 'flickr-gallery-' . uniqid();
        
        ob_start();
        ?>
        <div id="<?php echo esc_attr($block_id); ?>" 
             class="flickr-viewer-block" 
             data-search-term="<?php echo esc_attr($search_term); ?>"
             data-show-search="<?php echo esc_attr($show_search ? 'true' : 'false'); ?>"
             data-columns="<?php echo esc_attr($columns); ?>"
             data-max-images="<?php echo esc_attr($max_images); ?>">
            <!-- React component will be rendered here -->
        </div>
        <?php
        return ob_get_clean();
    }
    
    /**
     * Load plugin text domain for translations
     */
    public function load_textdomain() {
        load_plugin_textdomain(
            'flickr-viewer',
            false,
            dirname(FLICKR_VIEWER_PLUGIN_BASENAME) . '/languages'
        );
    }
    
    /**
     * Plugin activation
     */
    public function activate() {
        // Flush rewrite rules
        flush_rewrite_rules();
        
        // Create necessary directories
        $this->create_directories();
    }
    
    /**
     * Plugin deactivation
     */
    public function deactivate() {
        // Flush rewrite rules
        flush_rewrite_rules();
    }
    
    /**
     * Create necessary directories
     */
    private function create_directories() {
        $directories = array(
            FLICKR_VIEWER_PLUGIN_PATH . 'build',
            FLICKR_VIEWER_PLUGIN_PATH . 'src',
            FLICKR_VIEWER_PLUGIN_PATH . 'languages'
        );
        
        foreach ($directories as $directory) {
            if (!file_exists($directory)) {
                wp_mkdir_p($directory);
            }
        }
    }
}

// Initialize the plugin
FlickrViewerPlugin::get_instance();
