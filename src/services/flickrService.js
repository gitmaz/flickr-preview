/**
 * Flickr API service for fetching public feed data
 * Handles JSONP requests to Flickr's public feed API
 */

/**
 * Creates a JSONP request to Flickr API
 * @param {string} url - The API URL
 * @returns {Promise} - Promise that resolves with the response data
 */
function jsonpRequest(url) {
  return new Promise((resolve, reject) => {
    // Create a unique callback name
    const callbackName = `flickrCallback_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Create script element
    const script = document.createElement('script');
    // Add proper query parameter separator
    const separator = url.includes('?') ? '&' : '?';
    script.src = `${url}${separator}format=json&jsoncallback=${callbackName}`;
    script.async = true;
    
    // Set up global callback function
    window[callbackName] = (data) => {
      // Clean up
      document.head.removeChild(script);
      delete window[callbackName];
      resolve(data);
    };
    
    // Handle errors
    script.onerror = () => {
      document.head.removeChild(script);
      delete window[callbackName];
      reject(new Error('Failed to load Flickr feed'));
    };
    
    // Add script to document
    document.head.appendChild(script);
  });
}

/**
 * Fetches Flickr public feed data
 * @param {string} searchTerm - Optional search term to filter results
 * @returns {Promise<Object>} - Flickr feed data
 */
export async function fetchFlickrFeed(searchTerm = '') {
  try {
    // Flickr public feed API endpoint
    const baseUrl = 'https://api.flickr.com/services/feeds/photos_public.gne';
    
    // Build URL with optional search parameters
    let url = baseUrl;
    if (searchTerm.trim()) {
      url += `?tags=${encodeURIComponent(searchTerm.trim())}`;
    }
    
    const data = await jsonpRequest(url);
    
    // Validate response structure
    if (!data || !data.items) {
      throw new Error('Invalid response format from Flickr API');
    }
    
    return data;
  } catch (error) {
    console.error('Error in fetchFlickrFeed:', error);
    throw error;
  }
}

/**
 * Extracts high-resolution image URL from Flickr image data
 * @param {Object} image - Flickr image object
 * @returns {string} - High-resolution image URL
 */
export function getHighResImageUrl(image) {
  if (!image || !image.media) {
    return '';
  }
  
  // Flickr provides different sizes in the media object
  // We'll use the 'm' (medium) size as a good balance between quality and load time
  // For even higher resolution, we could parse the link to get the original size
  return image.media.m || image.link || '';
}

/**
 * Extracts author name from Flickr author string
 * @param {string} author - Flickr author string (format: "nobody@flickr.com (Author Name)")
 * @returns {string} - Cleaned author name
 */
export function extractAuthorName(author) {
  if (!author) return 'Unknown';
  
  // Extract name from format: "nobody@flickr.com (Author Name)"
  const match = author.match(/\(([^)]+)\)/);
  return match ? match[1] : author;
}

/**
 * Formats tags for display
 * @param {string} tags - Comma-separated tags string
 * @returns {Array} - Array of formatted tags
 */
export function formatTags(tags) {
  if (!tags) return [];
  
  return tags
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0)
    .slice(0, 10); // Limit to 10 tags for better UI
}
