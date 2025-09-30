# Flickr Viewer Plugin - Quick Installation Guide

## Prerequisites

- WordPress 5.0+ with Gutenberg
- Node.js 14+ (for building)
- PHP 7.4+

## Quick Start

### 1. Build the Plugin

```bash
# Navigate to plugin directory
cd wordpress/wp-content/plugins/flickr-viewer

# Run the build script (Windows)
build.bat

# Or manually:
npm install
npm run build
```

### 2. Activate the Plugin

1. Go to WordPress Admin → Plugins
2. Find "Flickr Viewer" in the plugin list
3. Click "Activate"

### 3. Use the Plugin

#### Method 1: Gutenberg Block

1. **Create/Edit a Post/Page**
2. **Add Block**: Click "+" → Search "Flickr Gallery"
3. **Configure Settings**:
   - Search Term: Enter tags (e.g., "nature", "sunset")
   - Show Search Box: Enable/disable visitor search
   - Columns: Number of columns (1-6)
   - Max Images: Maximum images to show (5-50)
4. **Publish/Update** your post

#### Method 2: Shortcode

Use the `[flickr_gallery]` shortcode anywhere in your content:

**Basic Usage:**
```
[flickr_gallery]
```

**With Parameters:**
```
[flickr_gallery search_term="nature" columns="4" max_images="15"]
```

**All Parameters:**
```
[flickr_gallery search_term="sunset landscape" show_search="true" columns="3" max_images="20"]
```

## Settings Explained

### Block Settings
| Setting | Description | Default |
|---------|-------------|---------|
| **Search Term** | Flickr tags to search for | Empty (recent photos) |
| **Show Search Box** | Allow visitors to search | Enabled |
| **Columns** | Gallery grid columns | 3 |
| **Max Images** | Maximum images displayed | 20 |

### Shortcode Parameters
| Parameter | Description | Default | Options |
|-----------|-------------|---------|---------|
| `search_term` | Flickr tags to search for | Empty (recent photos) | Any text |
| `show_search` | Show search box for visitors | `true` | `true` or `false` |
| `columns` | Number of columns in gallery | `3` | `1` to `6` |
| `max_images` | Maximum images to display | `20` | `5` to `50` |

## Example Usage

### Recent Photos
- Leave "Search Term" empty
- Shows latest Flickr uploads

### Tag-based Search
- Enter "nature" → Shows nature photos
- Enter "sunset landscape" → Shows sunset landscape photos
- Enter "portrait" → Shows portrait photos

## Troubleshooting

### Block Not Appearing
1. Ensure Gutenberg is active
2. Check plugin is activated
3. Verify build files exist in `/build/` directory

### Build Errors
1. Run `npm install` first
2. Check Node.js version (14+)
3. Clear npm cache: `npm cache clean --force`

### Images Not Loading
1. Check internet connection
2. Verify Flickr API access
3. Check browser console for errors

## Development

### Development Mode
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### File Structure
```
flickr-viewer/
├── flickr-viewer.php     # Main plugin file
├── src/                  # Source files
├── build/                # Built assets
└── README.md             # Full documentation
```

## Support

- Check the main README.md for detailed documentation
- Review WordPress Gutenberg block development guides
- Test with different themes and configurations

---

**Note**: This plugin uses Flickr's public feed API which has limitations:
- Only searches by tags, not titles
- Returns recent photos only
- No API key required
