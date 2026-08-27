const placeholderImage = '/documents/catPlaceholder.jpg';

export const getImagefromAPI = async function (query) {
  const url = `/api/image?query=${encodeURIComponent(query)}`;
  try {

    if (!navigator.onLine) {
      throw new Error('Offline: Cannot fetch image from API');
    }

    const response = await fetch(url);

    // Max limit reached by either the one set by me or Pexels...
    if (response.status == 429) {
      console.warn('Image API limit reached, using placeholder images...');
      return { photos: [{}, { src: { tiny: placeholderImage } }] };
    }

    if (!response.ok) {
      // Check if the server rejected
      const errData = await response.json();
      throw new Error(errData.error || 'Server error');
    }

    const data = await response.json();
    return data; // Returns Pexels JSON
  } catch (error) {
    console.error('Failed to fetch image:', error);
    return { photos: [{}, { src: { tiny: placeholderImage } }] };
  }
};
