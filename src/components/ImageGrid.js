import React from 'react';
import ImageCard from './ImageCard';
import './ImageGrid.css';

/**
 * ImageGrid component displays a grid of Flickr images
 * Handles loading states, empty states, and responsive grid layout
 * @param {Object} props - Component props
 * @param {Array} props.images - Array of Flickr image objects
 * @param {boolean} props.loading - Loading state indicator
 * @param {string} props.searchTerm - Current search term for empty state message
 */
function ImageGrid({ images, loading, searchTerm }) {
  /**
   * Renders loading skeleton cards
   * @returns {JSX.Element} - Loading skeleton components
   */
  const renderLoadingSkeletons = () => {
    return Array.from({ length: 12 }, (_, index) => (
      <div key={`skeleton-${index}`} className="image-card skeleton">
        <div className="skeleton-image"></div>
        <div className="skeleton-content">
          <div className="skeleton-title"></div>
          <div className="skeleton-author"></div>
          <div className="skeleton-tags"></div>
        </div>
      </div>
    ));
  };

  /**
   * Renders empty state message
   * @returns {JSX.Element} - Empty state component
   */
  const renderEmptyState = () => {
    const message = searchTerm 
      ? `No photos found for "${searchTerm}". Try a different search term.`
      : 'No photos available at the moment. Please try again later.';
    
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <svg 
            width="64" 
            height="64" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21,15 16,10 5,21"></polyline>
          </svg>
        </div>
        <h3 className="empty-state-title">
          {searchTerm ? 'No Results Found' : 'No Photos Available'}
        </h3>
        <p className="empty-state-message">{message}</p>
      </div>
    );
  };

  return (
    <div className="image-grid-container">
      {loading ? (
        <div className="image-grid">
          {renderLoadingSkeletons()}
        </div>
      ) : images.length === 0 ? (
        renderEmptyState()
      ) : (
        <>
          <div className="results-header">
            <h2 className="results-title">
              {searchTerm 
                ? `Search Results for "${searchTerm}"` 
                : 'Recent Photos'
              }
            </h2>
            <p className="results-count">
              {images.length} photo{images.length !== 1 ? 's' : ''} found
            </p>
          </div>
          
          <div className="image-grid">
            {images.map((image, index) => (
              <ImageCard 
                key={`${image.link}-${index}`} 
                image={image}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ImageGrid;

