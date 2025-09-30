import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import ImageGrid from './components/ImageGrid';
import { fetchFlickrFeed } from './services/flickrService';
import './App.css';

/**
 * Main App component that manages the Flickr feed viewer
 * Handles search state, API calls, and coordinates between components
 */
function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  /**
   * Fetches Flickr feed data based on search term
   * @param {string} term - Search term for Flickr API
   */
  const fetchImages = useCallback(async (term = '') => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchFlickrFeed(term);
      setImages(data.items || []);
    } catch (err) {
      setError('Failed to fetch images. Please try again.');
      console.error('Error fetching Flickr feed:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Handles search input changes with debouncing
   * Only searches after user stops typing for 2 seconds AND has 4+ characters
   * @param {string} term - Search term from input
   */
  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
    
    // Clear any existing timeout
    if (window.searchTimeout) {
      clearTimeout(window.searchTimeout);
    }
    
    // Only search if term has 4+ characters or is empty (to show recent photos)
    if (term.length >= 4 || term.length === 0) {
      // Debounce the API call for 2 seconds to allow uninterrupted typing
      window.searchTimeout = setTimeout(() => {
        fetchImages(term);
      }, 2000);
    }
  }, [fetchImages]);

  // Load initial images on component mount
  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  // Cleanup timeout on component unmount
  useEffect(() => {
    return () => {
      if (window.searchTimeout) {
        clearTimeout(window.searchTimeout);
      }
    };
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">Flickr Feed Viewer</h1>
          <p className="app-subtitle">
            Search and explore beautiful photos from Flickr's public feed
          </p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <SearchBar 
            onSearch={handleSearch}
            searchTerm={searchTerm}
            loading={loading}
          />
          
          {error && (
            <div className="error">
              {error}
            </div>
          )}

          <ImageGrid 
            images={images}
            loading={loading}
            searchTerm={searchTerm}
          />
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>&copy; 2024 Flickr Feed Viewer. Powered by Flickr API.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
