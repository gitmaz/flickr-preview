# User Profiles WordPress Plugin - Developer Guide

A comprehensive Gutenberg-enabled WordPress plugin development guide for the User Profiles plugin.

## File Structure

```
user-profiles/
├── user-profiles.php          # Main plugin file
├── package.json              # Node.js dependencies
├── webpack.admin.config.js   # Admin build configuration
├── webpack.frontend.config.js # Frontend build configuration
├── USER_GUIDE.md             # User documentation
├── DEVELOPER_GUIDE.md         # This file
├── src/
│   ├── admin.js              # Admin entry point
│   ├── frontend.js           # Frontend entry point
│   ├── api.js                # JSONPlaceholder API service
│   ├── UserCard.js           # User card component
│   ├── UserDetailsPopup.js   # User details modal
│   ├── AdminUsersDashboard.js # Admin dashboard
│   ├── AccountDropdown.js    # Account dropdown component
│   ├── admin.css             # Admin styles
│   └── frontend.css          # Frontend styles
└── build/                    # Built assets
    ├── admin.js
    ├── frontend.js
    ├── admin.css
    └── frontend.css
```

## Components

### UserCard
- Displays user information in a card format
- Shows avatar, name, username, email, company, and location
- Clickable with hover effects
- Responsive design

### UserDetailsPopup
- Modal popup for detailed user information
- Tabbed interface (Profile, Posts, Albums, Todos)
- Fetches additional data from API
- Keyboard navigation support

### AdminUsersDashboard
- Main admin interface
- User grid with search functionality
- Statistics display
- Loading and error states

### AccountDropdown
- Fixed position dropdown for logged-in users
- User avatar and name display
- Profile access and logout options
- Responsive design

## Development

### Building Assets
```bash
npm run build          # Build all assets
npm run build:admin    # Build admin assets only
npm run build:frontend # Build frontend assets only
npm run build:css      # Copy CSS files
```

### Development Mode
```bash
npm run dev            # Watch mode for development
```

### Development Workflow
1. **Setup**: Run `npm install` to install dependencies
2. **Development**: Use `npm run dev` for watch mode
3. **Building**: Run `npm run build` for production assets
4. **Testing**: Test in WordPress admin and frontend
5. **Debugging**: Use browser dev tools for React debugging

### Code Structure
- **Modular Components**: Each feature is a separate React component
- **API Service**: Centralized API calls to JSONPlaceholder
- **CSS Modules**: Separate CSS files for admin and frontend
- **Webpack Configs**: Separate configs for different build targets
- **WordPress Integration**: Proper enqueueing and localization

### Customization
- **Styling**: Modify CSS files in `src/` directory
- **Components**: Edit React components for functionality changes
- **API**: Extend API service for additional endpoints
- **WordPress**: Modify PHP file for WordPress-specific features

## Development Requirements

### System Requirements
- **Node.js**: 14.0+ with npm
- **Webpack**: 5.0+ (installed via npm)
- **Babel**: For JavaScript transpilation
- **Modern Browser**: Chrome 60+, Firefox 60+, Safari 12+, Edge 79+

### WordPress Development
- **Gutenberg**: Block editor development
- **REST API**: WordPress REST API integration
- **AJAX**: WordPress AJAX functionality
- **User System**: WordPress user management system
- **Admin Access**: Administrator privileges for admin features

## API Integration

### JSONPlaceholder Endpoints
```javascript
// Get all users
GET https://jsonplaceholder.typicode.com/users

// Get single user
GET https://jsonplaceholder.typicode.com/users/{id}

// Get user posts
GET https://jsonplaceholder.typicode.com/posts?userId={id}

// Get user albums
GET https://jsonplaceholder.typicode.com/albums?userId={id}

// Get user todos
GET https://jsonplaceholder.typicode.com/todos?userId={id}
```

### API Service Class
```javascript
class UserProfilesAPI {
    constructor() {
        this.baseUrl = 'https://jsonplaceholder.typicode.com';
    }

    async getAllUsers() { /* ... */ }
    async getUserById(userId) { /* ... */ }
    async getUserPosts(userId) { /* ... */ }
    async getUserAlbums(userId) { /* ... */ }
    async getUserTodos(userId) { /* ... */ }
}
```

## WordPress Integration

### Plugin Structure
```php
class UserProfilesPlugin {
    public function __construct() {
        add_action('init', array($this, 'init'));
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_frontend_scripts'));
        add_action('admin_enqueue_scripts', array($this, 'enqueue_admin_scripts'));
        add_action('wp_footer', array($this, 'add_account_dropdown'));
        add_action('wp_ajax_get_user_profile', array($this, 'ajax_get_user_profile'));
    }
}
```

### Asset Enqueueing
```php
// Frontend scripts
wp_enqueue_script('user-profiles-frontend', ...);
wp_enqueue_style('user-profiles-frontend-style', ...);

// Admin scripts
wp_enqueue_script('user-profiles-admin', ...);
wp_enqueue_style('user-profiles-admin-style', ...);
```

### AJAX Integration
```php
public function ajax_get_user_profile() {
    check_ajax_referer('user_profiles_nonce', 'nonce');
    $user_id = intval($_POST['user_id']);
    // ... API call logic
    wp_send_json_success($user_data);
}
```

## Webpack Configuration

### Admin Build
```javascript
module.exports = {
  entry: './src/admin.js',
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: 'admin.js',
    library: 'UserProfilesAdmin',
    libraryTarget: 'umd'
  },
  externals: {
    'react': 'React',
    'react-dom': 'ReactDOM',
    '@wordpress/element': 'wp.element'
  }
};
```

### Frontend Build
```javascript
module.exports = {
  entry: './src/frontend.js',
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: 'frontend.js',
    library: 'UserProfilesFrontend',
    libraryTarget: 'umd'
  }
};
```

## React Components

### Component Structure
```javascript
import React, { useState, useEffect } from 'react';
import UserProfilesAPI from './api';

const ComponentName = ({ props }) => {
    const [state, setState] = useState(initialState);
    
    useEffect(() => {
        // Side effects
    }, [dependencies]);
    
    return (
        <div className="component-wrapper">
            {/* JSX content */}
        </div>
    );
};

export default ComponentName;
```

### State Management
- **useState**: Local component state
- **useEffect**: Side effects and lifecycle
- **useCallback**: Memoized functions
- **Custom Hooks**: Reusable state logic

## Styling Architecture

### CSS Organization
- **admin.css**: Admin dashboard styles
- **frontend.css**: Frontend component styles
- **Component-specific**: Scoped styles per component
- **Responsive**: Mobile-first approach

### CSS Variables
```css
:root {
    --primary-color: #0073aa;
    --secondary-color: #f8f9fa;
    --text-color: #1d2327;
    --border-color: #e1e5e9;
    --shadow: 0 2px 8px rgba(0,0,0,0.1);
    --transition: all 0.3s ease;
}
```

### Responsive Design
```css
/* Mobile first */
.component { /* mobile styles */ }

/* Tablet */
@media (min-width: 768px) {
    .component { /* tablet styles */ }
}

/* Desktop */
@media (min-width: 1024px) {
    .component { /* desktop styles */ }
}
```

## Testing

### Manual Testing
1. **Admin Dashboard**: Test user grid, search, popup
2. **Frontend Dropdown**: Test account dropdown functionality
3. **Responsive**: Test on different screen sizes
4. **API Integration**: Verify data fetching works
5. **Error Handling**: Test error states and loading

### Browser Testing
- Chrome DevTools for debugging
- Network tab for API calls
- Console for JavaScript errors
- Responsive design testing

## Performance Optimization

### Code Splitting
- Separate admin and frontend bundles
- Lazy loading for heavy components
- Tree shaking for unused code

### Caching
- WordPress object caching
- Browser caching for static assets
- API response caching

### Optimization Tips
- Minimize API calls
- Use React.memo for expensive components
- Optimize images and assets
- Enable Gzip compression

## Security Considerations

### Input Validation
```php
$user_id = intval($_POST['user_id']);
$search_term = sanitize_text_field($_POST['search_term']);
```

### Nonce Verification
```php
check_ajax_referer('user_profiles_nonce', 'nonce');
```

### Capability Checks
```php
if (!current_user_can('manage_options')) {
    wp_die('Insufficient permissions');
}
```

## Deployment

### Production Build
```bash
npm run build
```

### Asset Optimization
- Minify JavaScript and CSS
- Optimize images
- Enable compression
- Set proper cache headers

### WordPress Integration
- Activate plugin
- Verify admin menu appears
- Test frontend functionality
- Check error logs

## Contributing

### Code Standards
- Follow WordPress coding standards
- Use ESLint for JavaScript
- Follow React best practices
- Write clear comments

### Git Workflow
1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request
5. Code review
6. Merge to main

## License

GPL-2.0-or-later

## Support

For development support and contributions, please contact the plugin author.
