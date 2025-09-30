# Flickr Viewer WordPress Plugin

A Gutenberg block plugin that allows you to embed Flickr photo galleries with search functionality directly into your WordPress posts and pages.

## Features

- 🎨 **Gutenberg Block**: Easy-to-use block editor integration
- 🔍 **Search Functionality**: Search Flickr photos by tags
- 📱 **Responsive Design**: Works perfectly on all devices
- ⚡ **Real-time Search**: Instant search with debouncing
- 🖼️ **Image Gallery**: Beautiful grid layout with hover effects
- 👤 **Author Information**: Display photographer names and links
- 🏷️ **Tag System**: Show relevant tags for each photo
- ⚙️ **Customizable**: Configure columns, max images, and search options

## Installation

### Method 1: Manual Installation

1. Download the plugin files
2. Upload to `/wp-content/plugins/flickr-viewer/`
3. Activate the plugin in WordPress admin
4. Build the assets (see Development section)

### Method 2: Development Installation

1. Navigate to the plugin directory:
   ```bash
   cd wordpress/wp-content/plugins/flickr-viewer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the plugin:
   ```bash
   npm run build
   ```

4. Activate the plugin in WordPress admin

## Usage

### Method 1: Gutenberg Block

1. **In Gutenberg Editor**:
   - Click the "+" button to add a new block
   - Search for "Flickr Gallery" or find it in the Media category
   - Click to add the block

2. **Configure Settings**:
   - **Search Term**: Enter tags to search for specific photos (leave empty for recent photos)
   - **Show Search Box**: Enable/disable the search functionality for visitors
   - **Columns**: Set the number of columns in the gallery (1-6)
   - **Maximum Images**: Set the maximum number of images to display (5-50)

### Method 2: Shortcode

You can also use the `[flickr_gallery]` shortcode in any content area:

#### Basic Usage
```
[flickr_gallery]
```

#### With Parameters
```
[flickr_gallery search_term="nature" columns="4" max_images="15"]
```

#### All Parameters
```
[flickr_gallery search_term="sunset landscape" show_search="true" columns="3" max_images="20"]
```

### Shortcode Parameters

| Parameter | Description | Default | Options |
|-----------|-------------|---------|---------|
| `search_term` | Flickr tags to search for | Empty (recent photos) | Any text |
| `show_search` | Show search box for visitors | `true` | `true` or `false` |
| `columns` | Number of columns in gallery | `3` | `1` to `6` |
| `max_images` | Maximum images to display | `20` | `5` to `50` |

### Shortcode Examples

#### Recent Photos (Default)
```
[flickr_gallery]
```

#### Nature Photos
```
[flickr_gallery search_term="nature"]
```

#### Portrait Gallery (4 columns, no search)
```
[flickr_gallery search_term="portrait" columns="4" show_search="false"]
```

#### Large Gallery (6 columns, 30 images)
```
[flickr_gallery columns="6" max_images="30"]
```

#### Sunset Photos (2 columns, 10 images)
```
[flickr_gallery search_term="sunset" columns="2" max_images="10"]
```

## Development

### Prerequisites

- Node.js (version 14 or higher)
- npm package manager
- WordPress development environment

### Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Development Mode**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

### File Structure

```
flickr-viewer/
├── flickr-viewer.php          # Main plugin file
├── package.json               # Node.js dependencies
├── webpack.config.js          # Webpack configuration
├── src/
│   ├── block-editor.js        # Gutenberg block editor component
│   ├── block-editor.css       # Block editor styles
│   ├── frontend.js            # Frontend React component
│   └── frontend.css           # Frontend styles
└── build/                     # Built assets (generated)
    ├── block-editor.js
    ├── block-editor.css
    ├── frontend.js
    └── frontend.css
```

### Available Scripts

- `npm run build` - Build all assets for production
- `npm run start` - Start development mode with watch
- `npm run dev` - Alias for start
- `npm run lint:js` - Lint JavaScript files
- `npm run lint:css` - Lint CSS files
- `npm run format` - Format code

## API Integration

The plugin uses Flickr's public feed API:

- **Endpoint**: `https://api.flickr.com/services/feeds/photos_public.gne`
- **Format**: JSONP
- **Search**: Tag-based filtering only
- **Rate Limiting**: No API key required

### Limitations

- Only searches by tags, not titles or descriptions
- Returns recent photos only (no historical data)
- Limited to Flickr's public feed API

## Customization

### Styling

The plugin includes comprehensive CSS that can be customized:

- **Search Bar**: `.flickr-search-bar`
- **Image Grid**: `.flickr-image-grid`
- **Image Cards**: `.flickr-image-card`
- **Responsive Design**: Mobile-first approach

### Hooks and Filters

The plugin provides WordPress hooks for customization:

```php
// Modify default attributes
add_filter('flickr_viewer_default_attributes', function($attributes) {
    $attributes['columns'] = 4;
    return $attributes;
});

// Modify API URL
add_filter('flickr_viewer_api_url', function($url, $search_term) {
    // Custom API modifications
    return $url;
}, 10, 2);
```

## Troubleshooting

### Common Issues

1. **Block Not Appearing**:
   - Ensure Gutenberg is active
   - Check if the plugin is properly activated
   - Verify build files exist in `/build/` directory

2. **Images Not Loading**:
   - Check internet connection
   - Verify Flickr API is accessible
   - Check browser console for errors

3. **Build Errors**:
   - Run `npm install` to ensure dependencies are installed
   - Check Node.js version compatibility
   - Clear npm cache: `npm cache clean --force`

### Debug Mode

Enable WordPress debug mode to see detailed error messages:

```php
// In wp-config.php
define('WP_DEBUG', true);
define('WP_DEBUG_LOG', true);
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This plugin is licensed under the GPL v2 or later.

## Changelog

### Version 1.0.0
- Initial release
- Gutenberg block integration
- Flickr API integration
- Responsive design
- Search functionality
- Customizable settings

## Support

For support and questions:
- Create an issue on GitHub
- Check the WordPress.org support forums
- Review the documentation

## Credits

- Built with React and WordPress Gutenberg
- Uses Flickr's public feed API
- Inspired by modern web development practices
