import React, { useState } from 'react';
import { getHighResImageUrl, extractAuthorName, formatTags } from '../services/flickrService';
import './ImageCard.css';

/**
 * ImageCard component displays individual Flickr image information
 * Shows thumbnail, author, tags, and links to high-resolution image
 * @param {Object} props - Component props
 * @param {Object} props.image - Flickr image object
 */
function ImageCard({ image }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Extract and format image data
  const title = image.title || 'Untitled';
  const author = extractAuthorName(image.author);
  const tags = formatTags(image.tags);
  const highResUrl = getHighResImageUrl(image);
  const thumbnailUrl = image.media?.m || highResUrl;
  const flickrUrl = image.link || '#';

  /**
   * Handles image load success
   */
  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  /**
   * Handles image load error
   */
  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  /**
   * Opens high-resolution image in new tab
   */
  const handleImageClick = () => {
    if (highResUrl) {
      window.open(highResUrl, '_blank', 'noopener,noreferrer');
    }
  };

  /**
   * Opens Flickr page in new tab
   */
  const handleFlickrClick = (event) => {
    event.stopPropagation();
    window.open(flickrUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="image-card">
      <div className="image-container" onClick={handleImageClick}>
        {!imageLoaded && !imageError && (
          <div className="image-placeholder">
            <div className="placeholder-icon">
              <svg 
                width="32" 
                height="32" 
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
          </div>
        )}
        
        {imageError ? (
          <div className="image-error">
            <div className="error-icon">
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
              </svg>
            </div>
            <p>Failed to load image</p>
          </div>
        ) : (
          <img
            src={thumbnailUrl}
            alt={title}
            className={`image-thumbnail ${imageLoaded ? 'loaded' : ''}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
          />
        )}
        
        <div className="image-overlay">
          <div className="overlay-content">
            <div className="view-fullscreen">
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
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
              </svg>
              <span>View Full Size</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="image-info">
        <h3 className="image-title" title={title}>
          {title}
        </h3>
        
        <div className="image-author">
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
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span 
            className="author-name" 
            onClick={handleFlickrClick}
            title={`View ${author}'s photos on Flickr`}
          >
            {author}
          </span>
        </div>
        
        {tags.length > 0 && (
          <div className="image-tags">
            <div className="tags-label">
              <svg 
                width="14" 
                height="14" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                <line x1="7" y1="7" x2="7.01" y2="7"></line>
              </svg>
              <span>Tags:</span>
            </div>
            <div className="tags-list">
              {tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageCard;

