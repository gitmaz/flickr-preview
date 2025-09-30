import React, { useState, useEffect } from 'react';
import './SearchBar.css';

/**
 * SearchBar component for Flickr feed search
 * Provides real-time search functionality with debouncing
 * @param {Object} props - Component props
 * @param {Function} props.onSearch - Callback function when search term changes
 * @param {string} props.searchTerm - Current search term
 * @param {boolean} props.loading - Loading state indicator
 */
function SearchBar({ onSearch, searchTerm, loading }) {
  const [inputValue, setInputValue] = useState(searchTerm);

  // Sync input value with external search term
  useEffect(() => {
    setInputValue(searchTerm);
  }, [searchTerm]);

  /**
   * Handles input change events
   * @param {Event} event - Input change event
   */
  const handleInputChange = (event) => {
    const value = event.target.value;
    setInputValue(value);
    onSearch(value);
  };


  /**
   * Clears the search input
   */
  const handleClear = () => {
    setInputValue('');
    onSearch('');
  };

  return (
    <div className="search-bar">
      <div className="search-form">
        <div className="search-input-container">
          <div className="search-icon">
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </div>
          
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Search in tags"
            className="search-input"
            disabled={loading}
          />
          
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="clear-button"
              disabled={loading}
              aria-label="Clear search"
            >
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          )}
          
          {loading && (
            <div className="loading-spinner">
              <div className="spinner"></div>
            </div>
          )}
        </div>
      </div>
      
      <div className="search-hint">
        <p>
          {loading 
            ? `Searching for "${inputValue}" in tags...` 
            : inputValue.length > 0 && inputValue.length < 4
            ? `Type ${4 - inputValue.length} more character${4 - inputValue.length === 1 ? '' : 's'} to enable search`
            : inputValue.length >= 4
            ? `Search will trigger 2 seconds after you stop typing`
            : 'Type at least 4 characters to search Flickr photo tags'
          }
        </p>
      </div>
    </div>
  );
}

export default SearchBar;
