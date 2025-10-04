import React, { useState, useEffect } from 'react';
import UserProfilesAPI from './api';

/**
 * User Details Popup Component
 * Displays detailed user information in a modal
 */
const UserDetailsPopup = ({ user, isOpen, onClose }) => {
    const [userDetails, setUserDetails] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('profile');
    const api = new UserProfilesAPI();

    console.log('UserDetailsPopup render - isOpen:', isOpen, 'user:', user);

    useEffect(() => {
        if (isOpen && user) {
            fetchUserDetails();
        }
    }, [isOpen, user]);

    const fetchUserDetails = async () => {
        setLoading(true);
        try {
            const [userData, posts, albums, todos] = await Promise.all([
                api.getUserById(user.id),
                api.getUserPosts(user.id),
                api.getUserAlbums(user.id),
                api.getUserTodos(user.id)
            ]);
            
            setUserDetails({
                ...userData,
                posts,
                albums,
                todos
            });
        } catch (error) {
            console.error('Error fetching user details:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            onClose();
        }
    };

    if (!isOpen) {
        console.log('Popup not open, returning null');
        return null;
    }

    console.log('Rendering popup overlay');

    return (
        <div 
            className="user-popup-overlay"
            onClick={handleOverlayClick}
            onKeyDown={handleKeyDown}
            tabIndex={-1}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0,0,0,0.5)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 999999,
                padding: '20px'
            }}
        >
            <div 
                className="user-popup-content"
                style={{
                    background: '#fff',
                    borderRadius: '12px',
                    maxWidth: '800px',
                    width: '100%',
                    maxHeight: '90vh',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                    position: 'relative',
                    zIndex: 1000000
                }}
            >
                <div className="user-popup-header">
                    <h2>User Profile</h2>
                    <button 
                        className="close-btn"
                        onClick={onClose}
                        aria-label="Close popup"
                    >
                        ×
                    </button>
                </div>

                {loading ? (
                    <div className="loading-spinner">
                        <div className="spinner"></div>
                        <p>Loading user details...</p>
                    </div>
                ) : userDetails ? (
                    <div className="user-popup-body">
                        {/* Profile Header */}
                        <div className="profile-header">
                            <img 
                                src={`https://i.pravatar.cc/200?img=${userDetails.id}`}
                                alt={`${userDetails.name} avatar`}
                                className="profile-avatar"
                            />
                            <div className="profile-info">
                                <h3>{userDetails.name}</h3>
                                <p className="username">@{userDetails.username}</p>
                                <p className="email">{userDetails.email}</p>
                                <p className="website">
                                    <a href={`http://${userDetails.website}`} target="_blank" rel="noopener noreferrer">
                                        {userDetails.website}
                                    </a>
                                </p>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="profile-tabs">
                            <button 
                                className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                                onClick={() => setActiveTab('profile')}
                            >
                                Profile
                            </button>
                            <button 
                                className={`tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
                                onClick={() => setActiveTab('posts')}
                            >
                                Posts ({userDetails.posts?.length || 0})
                            </button>
                            <button 
                                className={`tab-btn ${activeTab === 'albums' ? 'active' : ''}`}
                                onClick={() => setActiveTab('albums')}
                            >
                                Albums ({userDetails.albums?.length || 0})
                            </button>
                            <button 
                                className={`tab-btn ${activeTab === 'todos' ? 'active' : ''}`}
                                onClick={() => setActiveTab('todos')}
                            >
                                Todos ({userDetails.todos?.length || 0})
                            </button>
                        </div>

                        {/* Tab Content */}
                        <div className="tab-content">
                            {activeTab === 'profile' && (
                                <div className="profile-details">
                                    <div className="detail-section">
                                        <h4>Contact Information</h4>
                                        <p><strong>Phone:</strong> {userDetails.phone}</p>
                                        <p><strong>Email:</strong> {userDetails.email}</p>
                                        <p><strong>Website:</strong> 
                                            <a href={`http://${userDetails.website}`} target="_blank" rel="noopener noreferrer">
                                                {userDetails.website}
                                            </a>
                                        </p>
                                    </div>

                                    <div className="detail-section">
                                        <h4>Address</h4>
                                        <p>{userDetails.address?.street}</p>
                                        <p>{userDetails.address?.suite}</p>
                                        <p>{userDetails.address?.city}, {userDetails.address?.zipcode}</p>
                                        <p>{userDetails.address?.country}</p>
                                    </div>

                                    <div className="detail-section">
                                        <h4>Company</h4>
                                        <p><strong>Name:</strong> {userDetails.company?.name}</p>
                                        <p><strong>Catchphrase:</strong> {userDetails.company?.catchPhrase}</p>
                                        <p><strong>Business:</strong> {userDetails.company?.bs}</p>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'posts' && (
                                <div className="posts-list">
                                    {userDetails.posts?.map(post => (
                                        <div key={post.id} className="post-item">
                                            <h4>{post.title}</h4>
                                            <p>{post.body}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'albums' && (
                                <div className="albums-list">
                                    {userDetails.albums?.map(album => (
                                        <div key={album.id} className="album-item">
                                            <h4>{album.title}</h4>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'todos' && (
                                <div className="todos-list">
                                    {userDetails.todos?.map(todo => (
                                        <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                                            <input 
                                                type="checkbox" 
                                                checked={todo.completed}
                                                readOnly
                                            />
                                            <span>{todo.title}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="error-message">
                        <p>Failed to load user details</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserDetailsPopup;