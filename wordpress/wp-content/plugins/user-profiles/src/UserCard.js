import React from 'react';

/**
 * User Card Component
 * Displays user information in a card format
 */
const UserCard = ({ user, onClick, className = '' }) => {
    const handleClick = () => {
        if (onClick) {
            onClick(user);
        }
    };

    return (
        <div 
            className={`user-card ${className}`}
            onClick={handleClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleClick();
                }
            }}
        >
            <div className="user-card-avatar">
                <img 
                    src={`https://i.pravatar.cc/150?img=${user.id}`}
                    alt={`${user.name} avatar`}
                    className="avatar-image"
                />
            </div>
            
            <div className="user-card-content">
                <h3 className="user-name">{user.name}</h3>
                <p className="user-username">@{user.username}</p>
                <p className="user-email">{user.email}</p>
                <p className="user-company">{user.company?.name}</p>
                <p className="user-location">
                    {user.address?.city}, {user.address?.country}
                </p>
            </div>
            
            <div className="user-card-actions">
                <span className="view-profile-btn">View Profile</span>
            </div>
        </div>
    );
};

export default UserCard;
