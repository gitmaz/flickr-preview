import React, { useState } from 'react';
import UserDetailsPopup from './UserDetailsPopup';

/**
 * Account Dropdown Component
 * Displays user account menu in the top right corner
 */
const AccountDropdown = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);

    // Get current user data from WordPress
    React.useEffect(() => {
        if (window.userProfilesAjax && window.userProfilesAjax.currentUser) {
            setCurrentUser(window.userProfilesAjax.currentUser);
        }
    }, []);

    const handleToggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleProfileClick = () => {
        setIsProfileOpen(true);
        setIsOpen(false);
    };

    const handleLogout = () => {
        // WordPress logout URL
        window.location.href = '/wp-login.php?action=logout';
    };

    const handleCloseProfile = () => {
        setIsProfileOpen(false);
    };

    if (!currentUser) {
        return null;
    }

    return (
        <>
            <div className="account-dropdown-container">
                <div 
                    className="account-trigger"
                    onClick={handleToggleDropdown}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleToggleDropdown();
                        }
                    }}
                >
                    <img 
                        src={`https://i.pravatar.cc/40?img=${currentUser.ID}`}
                        alt={`${currentUser.display_name} avatar`}
                        className="user-avatar"
                    />
                    <span className="user-name">{currentUser.display_name}</span>
                    <span className="dropdown-arrow">{isOpen ? '▲' : '▼'}</span>
                </div>

                {isOpen && (
                    <div className="account-dropdown-menu">
                        <div className="dropdown-item" onClick={handleProfileClick}>
                            <span className="dropdown-icon">👤</span>
                            My Profile
                        </div>
                        <div className="dropdown-item" onClick={handleLogout}>
                            <span className="dropdown-icon">🚪</span>
                            Logout
                        </div>
                    </div>
                )}
            </div>

            <UserDetailsPopup
                user={{
                    id: currentUser.ID,
                    name: currentUser.display_name,
                    username: currentUser.user_login,
                    email: currentUser.user_email
                }}
                isOpen={isProfileOpen}
                onClose={handleCloseProfile}
            />
        </>
    );
};

export default AccountDropdown;
