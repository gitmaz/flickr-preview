import React from 'react';
import ReactDOM from 'react-dom';
import AdminUsersDashboard from './AdminUsersDashboard';

/**
 * Admin Entry Point
 * Renders the admin dashboard for user management
 */
const initAdminDashboard = () => {
    const adminContainer = document.getElementById('user-profiles-admin');
    
    if (adminContainer) {
        ReactDOM.render(<AdminUsersDashboard />, adminContainer);
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAdminDashboard);
} else {
    initAdminDashboard();
}
