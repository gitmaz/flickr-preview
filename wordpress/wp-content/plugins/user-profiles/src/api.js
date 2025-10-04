/**
 * API Service for JSONPlaceholder Users
 */

class UserProfilesAPI {
    constructor() {
        this.baseUrl = 'https://jsonplaceholder.typicode.com';
    }

    /**
     * Fetch all users
     */
    async getAllUsers() {
        try {
            const response = await fetch(`${this.baseUrl}/users`);
            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching users:', error);
            throw error;
        }
    }

    /**
     * Fetch single user by ID
     */
    async getUserById(userId) {
        try {
            const response = await fetch(`${this.baseUrl}/users/${userId}`);
            if (!response.ok) {
                throw new Error('Failed to fetch user');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching user:', error);
            throw error;
        }
    }

    /**
     * Fetch user posts
     */
    async getUserPosts(userId) {
        try {
            const response = await fetch(`${this.baseUrl}/posts?userId=${userId}`);
            if (!response.ok) {
                throw new Error('Failed to fetch user posts');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching user posts:', error);
            throw error;
        }
    }

    /**
     * Fetch user albums
     */
    async getUserAlbums(userId) {
        try {
            const response = await fetch(`${this.baseUrl}/albums?userId=${userId}`);
            if (!response.ok) {
                throw new Error('Failed to fetch user albums');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching user albums:', error);
            throw error;
        }
    }

    /**
     * Fetch user todos
     */
    async getUserTodos(userId) {
        try {
            const response = await fetch(`${this.baseUrl}/todos?userId=${userId}`);
            if (!response.ok) {
                throw new Error('Failed to fetch user todos');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching user todos:', error);
            throw error;
        }
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UserProfilesAPI;
} else {
    window.UserProfilesAPI = UserProfilesAPI;
}
