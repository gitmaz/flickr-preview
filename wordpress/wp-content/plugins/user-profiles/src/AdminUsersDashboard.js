import React, { useState, useEffect } from 'react';
import UserCard from './UserCard';
import UserDetailsPopup from './UserDetailsPopup';
import UserProfilesAPI from './api';

/**
 * Admin Users Dashboard Component
 * Displays all users in a grid layout for admin management
 */
const AdminUsersDashboard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredUsers, setFilteredUsers] = useState([]);
    const api = new UserProfilesAPI();

    useEffect(() => {
        fetchUsers();
    }, []);

    useEffect(() => {
        filterUsers();
    }, [users, searchTerm]);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const usersData = await api.getAllUsers();
            setUsers(usersData);
            setError(null);
        } catch (err) {
            setError('Failed to fetch users. Please try again.');
            console.error('Error fetching users:', err);
        } finally {
            setLoading(false);
        }
    };

    const filterUsers = () => {
        if (!searchTerm.trim()) {
            setFilteredUsers(users);
            return;
        }

        const filtered = users.filter(user => 
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.company?.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredUsers(filtered);
    };

    const handleUserClick = (user) => {
        console.log('User clicked:', user);
        setSelectedUser(user);
        setIsPopupOpen(true);
        console.log('Popup should be open now, isPopupOpen:', true);
    };

    const handleClosePopup = () => {
        console.log('Closing popup');
        setIsPopupOpen(false);
        setSelectedUser(null);
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    // Debug logging
    console.log('AdminUsersDashboard render - isPopupOpen:', isPopupOpen, 'selectedUser:', selectedUser);

    if (loading) {
        return (
            <div className="admin-dashboard">
                <div className="loading-container">
                    <div className="loading-spinner">
                        <div className="spinner"></div>
                        <p>Loading users...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="admin-dashboard">
                <div className="error-container">
                    <div className="error-message">
                        <h3>Error</h3>
                        <p>{error}</p>
                        <button onClick={fetchUsers} className="retry-btn">
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            <div className="dashboard-header">
                <h2>User Management Dashboard</h2>
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="search-input"
                    />
                </div>
            </div>

            <div className="dashboard-stats">
                <div className="stat-card">
                    <h3>Total Users</h3>
                    <p className="stat-number">{users.length}</p>
                </div>
                <div className="stat-card">
                    <h3>Filtered Results</h3>
                    <p className="stat-number">{filteredUsers.length}</p>
                </div>
            </div>

            <div className="users-grid">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map(user => (
                        <UserCard
                            key={user.id}
                            user={user}
                            onClick={handleUserClick}
                            className="admin-user-card"
                        />
                    ))
                ) : (
                    <div className="no-results">
                        <p>No users found matching your search criteria.</p>
                    </div>
                )}
            </div>

            {/* Debug info */}
            <div style={{marginTop: '20px', padding: '10px', background: '#f0f0f0', borderRadius: '5px'}}>
                <p><strong>Debug Info:</strong></p>
                <p>isPopupOpen: {isPopupOpen ? 'true' : 'false'}</p>
                <p>selectedUser: {selectedUser ? selectedUser.name : 'null'}</p>
            </div>

            <UserDetailsPopup
                user={selectedUser}
                isOpen={isPopupOpen}
                onClose={handleClosePopup}
            />
        </div>
    );
};

export default AdminUsersDashboard;