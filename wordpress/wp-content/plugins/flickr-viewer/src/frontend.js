import React, { useState, useEffect, useCallback } from 'react';

/**
 * Flickr Viewer Frontend Component
 * This component renders the Flickr gallery on the frontend
 */
function FlickrViewerFrontend({ 
    searchTerm = '', 
    showSearch = true, 
    columns = 3, 
    maxImages = 20 
}) {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [currentSearchTerm, setCurrentSearchTerm] = useState(searchTerm);

    /**
     * Fetch Flickr feed data
     */
    const fetchImages = useCallback(async (term = '') => {
        setLoading(true);
        setError(null);
        
        try {
            const data = await fetchFlickrFeed(term);
            const limitedImages = (data.items || []).slice(0, maxImages);
            setImages(limitedImages);
        } catch (err) {
            setError('Failed to fetch images. Please try again.');
            console.error('Error fetching Flickr feed:', err);
        } finally {
            setLoading(false);
        }
    }, [maxImages]);

    /**
     * Handle search input changes with debouncing
     */
    const handleSearch = useCallback((term) => {
        setCurrentSearchTerm(term);
        
        if (window.searchTimeout) {
            clearTimeout(window.searchTimeout);
        }
        
        if (term.length >= 4 || term.length === 0) {
            window.searchTimeout = setTimeout(() => {
                fetchImages(term);
            }, 2000);
        }
    }, [fetchImages]);

    // Load initial images
    useEffect(() => {
        fetchImages(searchTerm);
    }, [fetchImages, searchTerm]);

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (window.searchTimeout) {
                clearTimeout(window.searchTimeout);
            }
        };
    }, []);

    return (
        <div className="flickr-viewer-frontend">
            {showSearch && (
                <div className="flickr-search-bar">
                    <div className="search-input-container">
                        <div className="search-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.35-4.35"></path>
                            </svg>
                        </div>
                        <input
                            type="text"
                            value={currentSearchTerm}
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Search in tags"
                            className="search-input"
                            disabled={loading}
                        />
                        {currentSearchTerm && (
                            <button
                                type="button"
                                onClick={() => handleSearch('')}
                                className="clear-button"
                                disabled={loading}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
            )}

            {error && (
                <div className="flickr-error">
                    {error}
                </div>
            )}

            <div 
                className="flickr-image-grid" 
                style={{ 
                    gridTemplateColumns: `repeat(${columns}, 1fr)`,
                    gap: '20px'
                }}
            >
                {loading ? (
                    Array.from({ length: Math.min(6, maxImages) }, (_, index) => (
                        <div key={`skeleton-${index}`} className="flickr-image-card skeleton">
                            <div className="skeleton-image"></div>
                            <div className="skeleton-content">
                                <div className="skeleton-title"></div>
                                <div className="skeleton-author"></div>
                            </div>
                        </div>
                    ))
                ) : images.length === 0 ? (
                    <div className="flickr-empty-state">
                        <div className="empty-icon">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                <polyline points="21,15 16,10 5,21"></polyline>
                            </svg>
                        </div>
                        <h3>No Photos Found</h3>
                        <p>Try a different search term or check back later for new photos.</p>
                    </div>
                ) : (
                    images.map((image, index) => (
                        <FlickrImageCard key={`${image.link}-${index}`} image={image} />
                    ))
                )}
            </div>
        </div>
    );
}

/**
 * Individual Flickr Image Card Component
 */
function FlickrImageCard({ image }) {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);

    const title = image.title || 'Untitled';
    const author = extractAuthorName(image.author);
    const tags = formatTags(image.tags);
    const highResUrl = getHighResImageUrl(image);
    const thumbnailUrl = image.media?.m || highResUrl;
    const flickrUrl = image.link || '#';

    const handleImageLoad = () => setImageLoaded(true);
    const handleImageError = () => {
        setImageError(true);
        setImageLoaded(true);
    };

    const handleImageClick = () => {
        if (highResUrl) {
            window.open(highResUrl, '_blank', 'noopener,noreferrer');
        }
    };

    const handleFlickrClick = (event) => {
        event.stopPropagation();
        window.open(flickrUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="flickr-image-card">
            <div className="image-container" onClick={handleImageClick}>
                {!imageLoaded && !imageError && (
                    <div className="image-placeholder">
                        <div className="placeholder-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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

/**
 * Flickr API service functions
 */
function jsonpRequest(url) {
    return new Promise((resolve, reject) => {
        const callbackName = `flickrCallback_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        const script = document.createElement('script');
        const separator = url.includes('?') ? '&' : '?';
        script.src = `${url}${separator}format=json&jsoncallback=${callbackName}`;
        script.async = true;
        
        window[callbackName] = (data) => {
            document.head.removeChild(script);
            delete window[callbackName];
            resolve(data);
        };
        
        script.onerror = () => {
            document.head.removeChild(script);
            delete window[callbackName];
            reject(new Error('Failed to load Flickr feed'));
        };
        
        document.head.appendChild(script);
    });
}

async function fetchFlickrFeed(searchTerm = '') {
    try {
        const baseUrl = 'https://api.flickr.com/services/feeds/photos_public.gne';
        let url = baseUrl;
        if (searchTerm.trim()) {
            url += `?tags=${encodeURIComponent(searchTerm.trim())}`;
        }
        
        const data = await jsonpRequest(url);
        
        if (!data || !data.items) {
            throw new Error('Invalid response format from Flickr API');
        }
        
        return data;
    } catch (error) {
        console.error('Error in fetchFlickrFeed:', error);
        throw error;
    }
}

function getHighResImageUrl(image) {
    if (!image || !image.media) {
        return '';
    }
    return image.media.m || image.link || '';
}

function extractAuthorName(author) {
    if (!author) return 'Unknown';
    const match = author.match(/\(([^)]+)\)/);
    return match ? match[1] : author;
}

function formatTags(tags) {
    if (!tags) return [];
    return tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0)
        .slice(0, 10);
}

// Initialize the frontend component
document.addEventListener('DOMContentLoaded', function() {
    const flickrBlocks = document.querySelectorAll('.flickr-viewer-block');
    
    flickrBlocks.forEach(block => {
        const searchTerm = block.dataset.searchTerm || '';
        const showSearch = block.dataset.showSearch === 'true';
        const columns = parseInt(block.dataset.columns) || 3;
        const maxImages = parseInt(block.dataset.maxImages) || 20;
        
        // Render React component
        const root = ReactDOM.createRoot(block);
        root.render(
            <FlickrViewerFrontend 
                searchTerm={searchTerm}
                showSearch={showSearch}
                columns={columns}
                maxImages={maxImages}
            />
        );
    });
});

export default FlickrViewerFrontend;
