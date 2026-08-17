const apiKey = 'XPjnWi210180dISJ2Z6K9eH4FExGveCdv57xHMoje9DvcfddHkQKqExu';
export const getImagefromAPI = async function(query) {
  const url = `https://api.pexels.com/v1/search?query=${query}`;
  try {
  
    if(!navigator.onLine){
      throw new Error('Offline: Cannot fetch image from API');
    }

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: apiKey,
      },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    if (data){
      console.log("Returned an image.");
        return data;
    }
  } catch (error) {
    console.error('Failed to fetch image:', error);
  }
};
