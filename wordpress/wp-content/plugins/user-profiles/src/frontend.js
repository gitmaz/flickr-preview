import React from 'react';
import ReactDOM from 'react-dom';
import AccountDropdown from './AccountDropdown';

/**
 * Frontend Entry Point
 * Renders the account dropdown for logged-in users
 */
const initAccountDropdown = () => {
    const dropdownContainer = document.getElementById('user-profiles-account-dropdown');
    
    if (dropdownContainer) {
        ReactDOM.render(<AccountDropdown />, dropdownContainer);
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccountDropdown);
} else {
    initAccountDropdown();
}
