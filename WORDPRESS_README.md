# WordPress Installation with WP-CLI

This directory contains a fresh WordPress installation with WP-CLI (WordPress Command Line Interface) for Windows.

## What's Included

- **WordPress**: Latest version (6.8.2) extracted in the `wordpress/` folder
- **WP-CLI**: WordPress command line tool (`wp-cli.phar`)
- **Batch File**: `wp.bat` for easy WP-CLI usage on Windows
- **Gutenberg**: Block editor plugin (v21.7.0) pre-installed and activated

## Prerequisites

You need PHP installed on your system to use WP-CLI. If you don't have PHP:

1. **Download PHP**: Visit https://windows.php.net/download/
2. **Install PHP**: Extract to a folder (e.g., `C:\php`)
3. **Add to PATH**: Add PHP folder to your system PATH environment variable
4. **Verify**: Run `php --version` in command prompt

## Manual WP-CLI Installation

If you need to download WP-CLI manually:

### Method 1: Direct Download
```bash
# Download WP-CLI using PowerShell
powershell -Command "Invoke-WebRequest -Uri 'https://github.com/wp-cli/wp-cli/releases/download/v2.8.1/wp-cli-2.8.1.phar' -OutFile 'wp-cli.phar'"

# Or download using curl (if available)
curl -O https://github.com/wp-cli/wp-cli/releases/download/v2.8.1/wp-cli-2.8.1.phar
```

### Method 2: Using Composer
```bash
# Install WP-CLI globally via Composer
composer global require wp-cli/wp-cli
```

### Method 3: Manual Browser Download
1. Visit: https://github.com/wp-cli/wp-cli/releases/latest
2. Download `wp-cli-2.8.1.phar` (or latest version)
3. Rename it to `wp-cli.phar`
4. Place it in your project directory

### Verify Installation
```bash
# Test WP-CLI
php wp-cli.phar --info

# Or using the batch file
wp.bat --info

# Check WordPress version
wp.bat core version --path=wordpress

# List installed plugins (including Gutenberg)
wp.bat plugin list --path=wordpress
```

## WP-CLI Usage

### Using the Batch File (Recommended)
```bash
# Check WP-CLI info
wp.bat --info

# Navigate to WordPress directory
cd wordpress

# Install WordPress
wp.bat core install --url="http://localhost/wordpress" --title="My WordPress Site" --admin_user="admin" --admin_password="password" --admin_email="admin@example.com"

# Install plugins
wp.bat plugin install hello-dolly --activate

# Install Gutenberg (Block Editor)
wp.bat plugin install gutenberg --activate

# List plugins
wp.bat plugin list

# Install themes
wp.bat theme install twentytwentyfour --activate
```

### Direct PHP Usage
```bash
# If you prefer to use PHP directly
php wp-cli.phar --info
php wp-cli.phar core download
```

## WordPress Setup

1. **Database Setup**: Create a MySQL database for WordPress
2. **Configuration**: Copy `wp-config-sample.php` to `wp-config.php` and configure database settings
3. **Web Server**: Set up Apache/Nginx or use a local development environment like XAMPP/WAMP

## Gutenberg Block Editor

Gutenberg is WordPress's modern block editor that provides a visual, block-based editing experience.

### Install Gutenberg
```bash
# Install and activate Gutenberg plugin
wp.bat plugin install gutenberg --activate --path=wordpress

# Or install globally (affects all WordPress sites)
wp.bat plugin install gutenberg --activate
```

### Gutenberg Features
- **Block-based editing**: Create content using blocks (paragraphs, headings, images, etc.)
- **Visual editor**: See exactly how your content will look
- **Reusable blocks**: Save and reuse custom block combinations
- **Full-site editing**: Edit headers, footers, and other site elements
- **Theme compatibility**: Works with most modern WordPress themes

### Gutenberg Commands
```bash
# Check Gutenberg status
wp.bat plugin status gutenberg --path=wordpress

# Update Gutenberg to latest version
wp.bat plugin update gutenberg --path=wordpress

# Deactivate Gutenberg (revert to classic editor)
wp.bat plugin deactivate gutenberg --path=wordpress
```

## Common WP-CLI Commands

```bash
# Core commands
wp.bat core download          # Download WordPress
wp.bat core install           # Install WordPress
wp.bat core update            # Update WordPress

# Plugin commands
wp.bat plugin install [name] # Install plugin
wp.bat plugin activate [name] # Activate plugin
wp.bat plugin list           # List all plugins

# Theme commands
wp.bat theme install [name]  # Install theme
wp.bat theme activate [name] # Activate theme
wp.bat theme list            # List all themes

# Database commands
wp.bat db export             # Export database
wp.bat db import [file]      # Import database

# User commands
wp.bat user create           # Create user
wp.bat user list            # List users
```

## Troubleshooting

- **PHP not found**: Make sure PHP is installed and in your PATH
- **Permission errors**: Run command prompt as administrator
- **Database connection**: Ensure MySQL is running and database exists

## Next Steps

1. Set up a local web server (XAMPP, WAMP, or similar)
2. Create a MySQL database
3. Configure `wp-config.php` with database credentials
4. Run WordPress installation via WP-CLI or web interface
5. Start developing your WordPress site!

## Resources

- [WP-CLI Documentation](https://wp-cli.org/)
- [WordPress Codex](https://codex.wordpress.org/)
- [WordPress Developer Resources](https://developer.wordpress.org/)
