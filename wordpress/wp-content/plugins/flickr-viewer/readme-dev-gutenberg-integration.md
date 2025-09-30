# Converting React SPA to Gutenberg Plugin - Development Guide

This guide explains the step-by-step process of converting our React Flickr viewer SPA into a WordPress Gutenberg block plugin.

## Overview

We converted a standalone React Single Page Application (SPA) into a WordPress Gutenberg block plugin that allows users to embed Flickr photo galleries directly into their posts and pages.

## Original SPA Structure

```
src/
├── App.js                 # Main application component
├── App.css               # Main application styles
├── components/
│   ├── SearchBar.js      # Search input component
│   ├── SearchBar.css     # Search bar styles
│   ├── ImageGrid.js      # Image grid layout component
│   ├── ImageGrid.css     # Grid styles
│   ├── ImageCard.js      # Individual image card component
│   └── ImageCard.css     # Image card styles
├── services/
│   └── flickrService.js  # Flickr API integration
├── index.js              # React app entry point
└── index.css             # Global styles
```

## Conversion Process

### Step 1: Create WordPress Plugin Structure

```bash
# Create plugin directory
mkdir wordpress/wp-content/plugins/flickr-viewer
mkdir wordpress/wp-content/plugins/flickr-viewer/src
mkdir wordpress/wp-content/plugins/flickr-viewer/build
```

### Step 2: Create Main Plugin File

**File**: `flickr-viewer.php`

```php
<?php
/**
 * Plugin Name: Flickr Viewer
 * Description: A Gutenberg block that displays Flickr photos with search functionality
 * Version: 1.0.0
 * Author: Your Name
 * License: GPL v2 or later
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('FLICKR_VIEWER_VERSION', '1.0.0');
define('FLICKR_VIEWER_PLUGIN_URL', plugin_dir_url(__FILE__));
define('FLICKR_VIEWER_PLUGIN_PATH', plugin_dir_path(__FILE__));

class FlickrViewerPlugin {
    private static $instance = null;
    
    public static function get_instance() {
        if (null === self::$instance) {
            self::$instance = new self();
        }
        return self::$instance;
    }
    
    private function __construct() {
        add_action('init', array($this, 'init'));
        add_action('enqueue_block_editor_assets', array($this, 'enqueue_block_editor_assets'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_frontend_assets'));
    }
    
    public function init() {
        $this->register_block();
    }
    
    public function register_block() {
        if (!function_exists('register_block_type')) {
            return;
        }
        
        register_block_type('flickr-viewer/flickr-gallery', array(
            'editor_script' => 'flickr-viewer-block-editor',
            'editor_style' => 'flickr-viewer-block-editor',
            'style' => 'flickr-viewer-block-frontend',
            'render_callback' => array($this, 'render_flickr_gallery'),
            'attributes' => array(
                'searchTerm' => array('type' => 'string', 'default' => ''),
                'showSearch' => array('type' => 'boolean', 'default' => true),
                'columns' => array('type' => 'number', 'default' => 3),
                'maxImages' => array('type' => 'number', 'default' => 20)
            )
        ));
    }
    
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
    }
    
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
    
    public function render_flickr_gallery($attributes) {
        $search_term = sanitize_text_field($attributes['searchTerm'] ?? '');
        $show_search = $attributes['showSearch'] ?? true;
        $columns = intval($attributes['columns'] ?? 3);
        $max_images = intval($attributes['maxImages'] ?? 20);
        
        $block_id = 'flickr-gallery-' . uniqid();
        
        ob_start();
        ?>
        <div id="<?php echo esc_attr($block_id); ?>" 
             class="flickr-viewer-block" 
             data-search-term="<?php echo esc_attr($search_term); ?>"
             data-show-search="<?php echo esc_attr($show_search ? 'true' : 'false'); ?>"
             data-columns="<?php echo esc_attr($columns); ?>"
             data-max-images="<?php echo esc_attr($max_images); ?>">
        </div>
        <?php
        return ob_get_clean();
    }
}

FlickrViewerPlugin::get_instance();
```

### Step 3: Convert SPA Components to Gutenberg Block

**File**: `src/block-editor.js`

```javascript
import { registerBlockType } from '@wordpress/blocks';
import { 
    InspectorControls, 
    useBlockProps 
} from '@wordpress/block-editor';
import { 
    PanelBody, 
    TextControl, 
    ToggleControl, 
    RangeControl,
    Placeholder 
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';

registerBlockType('flickr-viewer/flickr-gallery', {
    title: __('Flickr Gallery', 'flickr-viewer'),
    description: __('Display Flickr photos with search functionality', 'flickr-viewer'),
    icon: 'format-gallery',
    category: 'media',
    keywords: [
        __('flickr', 'flickr-viewer'),
        __('photos', 'flickr-viewer'),
        __('gallery', 'flickr-viewer')
    ],
    supports: {
        align: ['wide', 'full'],
        html: false
    },
    attributes: {
        searchTerm: { type: 'string', default: '' },
        showSearch: { type: 'boolean', default: true },
        columns: { type: 'number', default: 3 },
        maxImages: { type: 'number', default: 20 }
    },
    edit: function(props) {
        const { attributes, setAttributes } = props;
        const { searchTerm, showSearch, columns, maxImages } = attributes;
        
        const blockProps = useBlockProps({
            className: 'flickr-viewer-block-editor'
        });
        
        return (
            <div {...blockProps}>
                <InspectorControls>
                    <PanelBody title={__('Flickr Settings', 'flickr-viewer')}>
                        <TextControl
                            label={__('Search Term', 'flickr-viewer')}
                            help={__('Enter tags to search for specific photos', 'flickr-viewer')}
                            value={searchTerm}
                            onChange={(value) => setAttributes({ searchTerm: value })}
                        />
                        
                        <ToggleControl
                            label={__('Show Search Box', 'flickr-viewer')}
                            help={__('Allow visitors to search for photos', 'flickr-viewer')}
                            checked={showSearch}
                            onChange={(value) => setAttributes({ showSearch: value })}
                        />
                        
                        <RangeControl
                            label={__('Columns', 'flickr-viewer')}
                            help={__('Number of columns in the gallery', 'flickr-viewer')}
                            value={columns}
                            onChange={(value) => setAttributes({ columns: value })}
                            min={1}
                            max={6}
                        />
                        
                        <RangeControl
                            label={__('Maximum Images', 'flickr-viewer')}
                            help={__('Maximum number of images to display', 'flickr-viewer')}
                            value={maxImages}
                            onChange={(value) => setAttributes({ maxImages: value })}
                            min={5}
                            max={50}
                        />
                    </PanelBody>
                </InspectorControls>
                
                <Placeholder
                    icon="format-gallery"
                    label={__('Flickr Gallery', 'flickr-viewer')}
                    instructions={__('Configure your Flickr gallery settings in the sidebar.', 'flickr-viewer')}
                >
                    <div className="flickr-viewer-preview">
                        <h4>{__('Gallery Preview', 'flickr-viewer')}</h4>
                        <p><strong>{__('Search Term:', 'flickr-viewer')}</strong> {searchTerm || __('Recent photos', 'flickr-viewer')}</p>
                        <p><strong>{__('Columns:', 'flickr-viewer')}</strong> {columns}</p>
                        <p><strong>{__('Max Images:', 'flickr-viewer')}</strong> {maxImages}</p>
                        <p><strong>{__('Search Box:', 'flickr-viewer')}</strong> {showSearch ? __('Enabled', 'flickr-viewer') : __('Disabled', 'flickr-viewer')}</p>
                    </div>
                </Placeholder>
            </div>
        );
    },
    save: function() {
        return null; // Server-side rendering
    }
});
```

### Step 4: Convert SPA Frontend to WordPress Component

**File**: `src/frontend.js`

```javascript
import React, { useState, useEffect, useCallback } from 'react';

// Convert our App.js main component
function FlickrViewerFrontend({ 
    searchTerm = '', 
    showSearch = true, 
    columns = 3, 
    maxImages = 20 
}) {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [currentSearchTerm, setCurrentSearchTerm] = useState(searchTerm);

    // Convert our fetchImages function from App.js
    const fetchImages = useCallback(async (term = '') => {
        setLoading(true);
        setError(null);
        
        try {
            const data = await fetchFlickrFeed(term);
            const limitedImages = (data.items || []).slice(0, maxImages);
            setImages(limitedImages);
        } catch (err) {
            setError('Failed to fetch images. Please try again.');
            console.error('Error fetching Flickr feed:', err);
        } finally {
            setLoading(false);
        }
    }, [maxImages]);

    // Convert our handleSearch function from App.js
    const handleSearch = useCallback((term) => {
        setCurrentSearchTerm(term);
        
        if (window.searchTimeout) {
            clearTimeout(window.searchTimeout);
        }
        
        if (term.length >= 4 || term.length === 0) {
            window.searchTimeout = setTimeout(() => {
                fetchImages(term);
            }, 2000);
        }
    }, [fetchImages]);

    useEffect(() => {
        fetchImages(searchTerm);
    }, [fetchImages, searchTerm]);

    useEffect(() => {
        return () => {
            if (window.searchTimeout) {
                clearTimeout(window.searchTimeout);
            }
        };
    }, []);

    return (
        <div className="flickr-viewer-frontend">
            {/* Convert SearchBar component */}
            {showSearch && (
                <div className="flickr-search-bar">
                    <div className="search-input-container">
                        <div className="search-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.35-4.35"></path>
                            </svg>
                        </div>
                        <input
                            type="text"
                            value={currentSearchTerm}
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Search in tags"
                            className="search-input"
                            disabled={loading}
                        />
                        {currentSearchTerm && (
                            <button
                                type="button"
                                onClick={() => handleSearch('')}
                                className="clear-button"
                                disabled={loading}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        )}
                        {loading && (
                            <div className="loading-spinner">
                                <div className="spinner"></div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {error && (
                <div className="flickr-error">
                    {error}
                </div>
            )}

            {/* Convert ImageGrid component */}
            <div 
                className="flickr-image-grid" 
                style={{ 
                    gridTemplateColumns: `repeat(${columns}, 1fr)`,
                    gap: '20px'
                }}
            >
                {loading ? (
                    // Convert skeleton loading from ImageGrid.js
                    Array.from({ length: Math.min(6, maxImages) }, (_, index) => (
                        <div key={`skeleton-${index}`} className="flickr-image-card skeleton">
                            <div className="skeleton-image"></div>
                            <div className="skeleton-content">
                                <div className="skeleton-title"></div>
                                <div className="skeleton-author"></div>
                            </div>
                        </div>
                    ))
                ) : images.length === 0 ? (
                    // Convert empty state from ImageGrid.js
                    <div className="flickr-empty-state">
                        <div className="empty-icon">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                <polyline points="21,15 16,10 5,21"></polyline>
                            </svg>
                        </div>
                        <h3>No Photos Found</h3>
                        <p>Try a different search term or check back later for new photos.</p>
                    </div>
                ) : (
                    images.map((image, index) => (
                        <FlickrImageCard key={`${image.link}-${index}`} image={image} />
                    ))
                )}
            </div>
        </div>
    );
}

// Convert ImageCard component
function FlickrImageCard({ image }) {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);

    const title = image.title || 'Untitled';
    const author = extractAuthorName(image.author);
    const tags = formatTags(image.tags);
    const highResUrl = getHighResImageUrl(image);
    const thumbnailUrl = image.media?.m || highResUrl;
    const flickrUrl = image.link || '#';

    const handleImageLoad = () => setImageLoaded(true);
    const handleImageError = () => {
        setImageError(true);
        setImageLoaded(true);
    };

    const handleImageClick = () => {
        if (highResUrl) {
            window.open(highResUrl, '_blank', 'noopener,noreferrer');
        }
    };

    const handleFlickrClick = (event) => {
        event.stopPropagation();
        window.open(flickrUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="flickr-image-card">
            <div className="image-container" onClick={handleImageClick}>
                {!imageLoaded && !imageError && (
                    <div className="image-placeholder">
                        <div className="placeholder-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                <polyline points="21,15 16,10 5,21"></polyline>
                            </svg>
                        </div>
                    </div>
                )}
                
                {imageError ? (
                    <div className="image-error">
                        <div className="error-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="15" y1="9" x2="9" y2="15"></line>
                                <line x1="9" y1="9" x2="15" y2="15"></line>
                            </svg>
                        </div>
                        <p>Failed to load image</p>
                    </div>
                ) : (
                    <img
                        src={thumbnailUrl}
                        alt={title}
                        className={`image-thumbnail ${imageLoaded ? 'loaded' : ''}`}
                        onLoad={handleImageLoad}
                        onError={handleImageError}
                        loading="lazy"
                    />
                )}
                
                <div className="image-overlay">
                    <div className="overlay-content">
                        <div className="view-fullscreen">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                            </svg>
                            <span>View Full Size</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="image-info">
                <h3 className="image-title" title={title}>
                    {title}
                </h3>
                
                <div className="image-author">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    <span 
                        className="author-name" 
                        onClick={handleFlickrClick}
                        title={`View ${author}'s photos on Flickr`}
                    >
                        {author}
                    </span>
                </div>
                
                {tags.length > 0 && (
                    <div className="image-tags">
                        <div className="tags-label">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                                <line x1="7" y1="7" x2="7.01" y2="7"></line>
                            </svg>
                            <span>Tags:</span>
                        </div>
                        <div className="tags-list">
                            {tags.map((tag, index) => (
                                <span key={index} className="tag">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// Convert flickrService.js functions
function jsonpRequest(url) {
    return new Promise((resolve, reject) => {
        const callbackName = `flickrCallback_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        const script = document.createElement('script');
        const separator = url.includes('?') ? '&' : '?';
        script.src = `${url}${separator}format=json&jsoncallback=${callbackName}`;
        script.async = true;
        
        window[callbackName] = (data) => {
            document.head.removeChild(script);
            delete window[callbackName];
            resolve(data);
        };
        
        script.onerror = () => {
            document.head.removeChild(script);
            delete window[callbackName];
            reject(new Error('Failed to load Flickr feed'));
        };
        
        document.head.appendChild(script);
    });
}

async function fetchFlickrFeed(searchTerm = '') {
    try {
        const baseUrl = 'https://api.flickr.com/services/feeds/photos_public.gne';
        let url = baseUrl;
        if (searchTerm.trim()) {
            url += `?tags=${encodeURIComponent(searchTerm.trim())}`;
        }
        
        const data = await jsonpRequest(url);
        
        if (!data || !data.items) {
            throw new Error('Invalid response format from Flickr API');
        }
        
        return data;
    } catch (error) {
        console.error('Error in fetchFlickrFeed:', error);
        throw error;
    }
}

function getHighResImageUrl(image) {
    if (!image || !image.media) {
        return '';
    }
    return image.media.m || image.link || '';
}

function extractAuthorName(author) {
    if (!author) return 'Unknown';
    const match = author.match(/\(([^)]+)\)/);
    return match ? match[1] : author;
}

function formatTags(tags) {
    if (!tags) return [];
    return tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0)
        .slice(0, 10);
}

// Initialize the frontend component
document.addEventListener('DOMContentLoaded', function() {
    const flickrBlocks = document.querySelectorAll('.flickr-viewer-block');
    
    flickrBlocks.forEach(block => {
        const searchTerm = block.dataset.searchTerm || '';
        const showSearch = block.dataset.showSearch === 'true';
        const columns = parseInt(block.dataset.columns) || 3;
        const maxImages = parseInt(block.dataset.maxImages) || 20;
        
        const root = ReactDOM.createRoot(block);
        root.render(
            <FlickrViewerFrontend 
                searchTerm={searchTerm}
                showSearch={showSearch}
                columns={columns}
                maxImages={maxImages}
            />
        );
    });
});

export default FlickrViewerFrontend;
```

### Step 5: Convert CSS Styles

**File**: `src/frontend.css`

```css
/* Convert styles from our SPA components */

/* Convert SearchBar.css */
.flickr-search-bar {
    margin-bottom: 30px;
}

.search-input-container {
    position: relative;
    display: flex;
    align-items: center;
    max-width: 500px;
    margin: 0 auto;
}

/* Convert ImageGrid.css */
.flickr-image-grid {
    display: grid;
    gap: 24px;
    margin-bottom: 40px;
}

/* Convert ImageCard.css */
.flickr-image-card {
    background-color: white;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    cursor: pointer;
}

/* Convert App.css */
.flickr-viewer-frontend {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    margin: 20px 0;
}

/* Add responsive design */
@media (max-width: 768px) {
    .flickr-image-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)) !important;
        gap: 20px;
    }
}
```

**File**: `src/block-editor.css`

```css
/* Block editor specific styles */
.flickr-viewer-block-editor {
    border: 2px dashed #ccc;
    border-radius: 8px;
    padding: 20px;
    margin: 20px 0;
    background-color: #f9f9f9;
}

.flickr-viewer-preview {
    text-align: center;
    padding: 20px;
}

.flickr-viewer-preview h4 {
    margin-top: 0;
    color: #333;
}

.flickr-viewer-preview p {
    margin: 8px 0;
    color: #666;
}
```

### Step 6: Create Build Configuration

**File**: `package.json`

```json
{
  "name": "flickr-viewer-plugin",
  "version": "1.0.0",
  "description": "WordPress Gutenberg block for displaying Flickr photos",
  "scripts": {
    "build": "npm run build:editor && npm run build:frontend",
    "build:editor": "wp-scripts build src/block-editor.js --output-path=build/",
    "build:frontend": "webpack --mode=production --entry=./src/frontend.js --output-path=build/ --output-filename=frontend.js",
    "start": "wp-scripts start src/block-editor.js --output-path=build/",
    "dev": "npm run start"
  },
  "devDependencies": {
    "@wordpress/scripts": "^27.0.0",
    "webpack": "^5.88.0",
    "webpack-cli": "^5.1.0"
  },
  "dependencies": {
    "@wordpress/blocks": "^12.0.0",
    "@wordpress/block-editor": "^11.0.0",
    "@wordpress/components": "^25.0.0",
    "@wordpress/element": "^5.0.0",
    "@wordpress/i18n": "^4.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
```

**File**: `webpack.config.js`

```javascript
const path = require('path');

module.exports = {
  entry: './src/frontend.js',
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: 'frontend.js',
    library: 'FlickrViewerFrontend',
    libraryTarget: 'umd'
  },
  externals: {
    'react': 'React',
    'react-dom': 'ReactDOM',
    '@wordpress/element': 'wp.element'
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react']
          }
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  resolve: {
    extensions: ['.js', '.jsx']
  }
};
```

## Key Conversion Steps

### 1. **Component Structure Changes**

| SPA Component | WordPress Plugin | Purpose |
|---------------|------------------|---------|
| `App.js` | `frontend.js` | Main React component |
| `SearchBar.js` | Integrated into `frontend.js` | Search functionality |
| `ImageGrid.js` | Integrated into `frontend.js` | Grid layout |
| `ImageCard.js` | `FlickrImageCard` in `frontend.js` | Individual image display |
| `flickrService.js` | Functions in `frontend.js` | API integration |

### 2. **State Management Changes**

**SPA Approach**:
```javascript
// App.js - Centralized state
const [images, setImages] = useState([]);
const [loading, setLoading] = useState(false);
const [searchTerm, setSearchTerm] = useState('');
```

**WordPress Plugin Approach**:
```javascript
// frontend.js - Props-based state
function FlickrViewerFrontend({ 
    searchTerm = '', 
    showSearch = true, 
    columns = 3, 
    maxImages = 20 
}) {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentSearchTerm, setCurrentSearchTerm] = useState(searchTerm);
}
```

### 3. **Rendering Changes**

**SPA Approach**:
```javascript
// index.js
ReactDOM.render(<App />, document.getElementById('root'));
```

**WordPress Plugin Approach**:
```javascript
// frontend.js - Multiple instances
document.addEventListener('DOMContentLoaded', function() {
    const flickrBlocks = document.querySelectorAll('.flickr-viewer-block');
    
    flickrBlocks.forEach(block => {
        const root = ReactDOM.createRoot(block);
        root.render(<FlickrViewerFrontend {...props} />);
    });
});
```

### 4. **Configuration Changes**

**SPA Approach**:
- Hardcoded settings
- Single configuration

**WordPress Plugin Approach**:
- Gutenberg block attributes
- User-configurable settings
- Multiple instances per page

## Build Process

### 1. **Install Dependencies**
```bash
cd wordpress/wp-content/plugins/flickr-viewer
npm install
```

### 2. **Build Assets**
```bash
npm run build
```

### 3. **Activate Plugin**
- Go to WordPress Admin → Plugins
- Activate "Flickr Viewer"

### 4. **Use the Block**
- Add "Flickr Gallery" block to posts/pages
- Configure settings in sidebar
- Publish/Update

## Key Differences

| Aspect | SPA | WordPress Plugin |
|--------|-----|------------------|
| **Entry Point** | Single React app | Multiple block instances |
| **State Management** | Centralized | Props-based |
| **Configuration** | Hardcoded | User-configurable |
| **Styling** | Global CSS | Scoped CSS |
| **API Integration** | Direct | Same (no changes needed) |
| **Rendering** | Single root | Multiple roots |
| **Build Process** | Create React App | WordPress Scripts + Webpack |

## Benefits of Conversion

1. **WordPress Integration**: Native Gutenberg block
2. **User-Friendly**: Visual block editor interface
3. **Customizable**: Multiple configuration options
4. **Reusable**: Can be used in multiple posts/pages
5. **Professional**: Complete plugin with documentation
6. **Maintainable**: Clean code structure and build process

## Common Challenges

1. **Multiple Instances**: Handle multiple blocks on same page
2. **WordPress Dependencies**: Use WordPress React instead of standalone React
3. **Build Process**: Set up proper build pipeline
4. **Styling Conflicts**: Avoid conflicts with theme styles
5. **API Limitations**: Same Flickr API limitations apply

This conversion process transforms a standalone React SPA into a professional WordPress plugin that integrates seamlessly with the Gutenberg block editor.
