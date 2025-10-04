# User Profiles WordPress Plugin - User Guide

A comprehensive WordPress plugin that provides beautiful user profile management with admin dashboard and user account features.

## Features

### 🎯 **Admin Dashboard**
- **User Management**: View all users from JSONPlaceholder API in a beautiful card grid
- **Search Functionality**: Real-time search through user names, usernames, emails, and companies
- **User Details Popup**: Click any user card to view detailed profile information
- **Statistics**: Display total users and filtered results
- **Responsive Design**: Works perfectly on desktop and mobile devices

### 👤 **User Account Dropdown**
- **Top-Right Corner**: Fixed position account dropdown for logged-in users
- **User Avatar**: Displays current user's avatar and name
- **My Profile**: Access personal profile details
- **Logout**: Quick logout functionality
- **Responsive**: Adapts to different screen sizes

### 📊 **User Profile Details**
- **Comprehensive Information**: Contact details, address, company information
- **Tabbed Interface**: Profile, Posts, Albums, and Todos tabs
- **Real-time Data**: Fetches live data from JSONPlaceholder API
- **Interactive Elements**: Checkboxes for todos, clickable links
- **Beautiful UI**: Modern design with smooth animations

## Installation

### Method 1: Manual Installation
1. Upload the `user-profiles` folder to `/wp-content/plugins/`
2. Activate the plugin through the 'Plugins' menu in WordPress
3. Run `npm install` in the plugin directory
4. Run `npm run build` to build the assets

### Method 2: Development Setup
```bash
cd wordpress/wp-content/plugins/user-profiles
npm install
npm run build
```

## Usage

### Admin Dashboard
1. **Access**: Go to WordPress Admin → User Profiles
2. **View Users**: See all users in a responsive grid layout
3. **Search**: Use the search bar to filter users
4. **View Details**: Click any user card to see detailed information

### User Account Dropdown
- **Automatic**: Appears automatically for logged-in users
- **Location**: Top-right corner of all pages
- **Profile Access**: Click "My Profile" to view personal details
- **Logout**: Click "Logout" to sign out
- **WordPress Admin Bar**: Automatically hides the default WordPress admin bar to prevent duplication

### Settings
1. **Access**: Go to WordPress Admin → User Profiles → Settings
2. **Hide Admin Bar**: Toggle to hide/show the default WordPress admin bar
3. **Save Changes**: Click "Save Changes" to apply settings

## API Integration

The plugin integrates with JSONPlaceholder API endpoints:

- **Users**: `https://jsonplaceholder.typicode.com/users`
- **User Details**: `https://jsonplaceholder.typicode.com/users/{id}`
- **User Posts**: `https://jsonplaceholder.typicode.com/posts?userId={id}`
- **User Albums**: `https://jsonplaceholder.typicode.com/albums?userId={id}`
- **User Todos**: `https://jsonplaceholder.typicode.com/todos?userId={id}`

## Styling

The plugin includes comprehensive CSS styling:

- **Modern Design**: Clean, professional appearance
- **Responsive**: Works on all device sizes
- **Animations**: Smooth transitions and hover effects
- **Accessibility**: Keyboard navigation and screen reader support
- **Consistent**: Matches WordPress admin styling

### Design System
- **Color Scheme**: Professional blue (#0073aa) with neutral grays
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Consistent padding and margins throughout
- **Shadows**: Subtle box-shadows for depth and visual hierarchy
- **Border Radius**: Rounded corners for modern appearance
- **Transitions**: Smooth 0.3s ease transitions for all interactive elements

### Responsive Breakpoints
- **Desktop**: Full grid layout with hover effects
- **Tablet**: Adjusted grid columns and spacing
- **Mobile**: Single column layout with touch-friendly interactions
- **Small Mobile**: Optimized for small screens with hidden elements

## Requirements

### System Requirements
- **WordPress**: 5.0 or higher
- **PHP**: 7.4 or higher
- **Node.js**: 14.0 or higher (for development)
- **Web Server**: Apache or Nginx
- **Database**: MySQL 5.6+ or MariaDB 10.1+

### WordPress Requirements
- **Gutenberg**: Block editor enabled
- **REST API**: WordPress REST API enabled
- **AJAX**: WordPress AJAX functionality
- **User System**: WordPress user management system
- **Admin Access**: Administrator privileges for admin features

### Performance Requirements
- **Memory**: Minimum 128MB PHP memory limit
- **Execution Time**: 30+ seconds for API calls
- **Storage**: 10MB+ for plugin files
- **Network**: Stable internet connection for API calls

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Security

- Nonce verification for AJAX requests
- Input sanitization and validation
- Capability checks for admin access
- Secure API communication

## Troubleshooting

### Common Issues

**Plugin not loading**
- Check if WordPress version is 5.0+
- Verify PHP version is 7.4+
- Ensure plugin is activated

**Admin dashboard not showing**
- Verify you have administrator privileges
- Check if assets are built (`npm run build`)
- Clear browser cache

**Account dropdown not appearing**
- Ensure you're logged in
- Check if frontend assets are loaded
- Verify JavaScript is enabled

**API calls failing**
- Check internet connection
- Verify JSONPlaceholder API is accessible
- Check browser console for errors

### Getting Help

If you encounter issues:
1. Check the browser console for JavaScript errors
2. Verify all requirements are met
3. Clear browser cache and WordPress cache
4. Contact the plugin author for support

## License

GPL-2.0-or-later

## Support

For support and feature requests, please contact the plugin author.

## Changelog

### Version 1.0.0
- Initial release
- Admin dashboard with user management
- User account dropdown
- JSONPlaceholder API integration
- Responsive design
- Comprehensive user profile details
