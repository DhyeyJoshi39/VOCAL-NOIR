export const getAudioStreamId = async (searchQuery) => {
  const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
  
  if (!apiKey || apiKey === 'your_youtube_api_key_here') {
    console.warn("YouTube API Key missing in .env.local! Cannot stream audio.");
    return null;
  }

  try {
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=1&q=${encodeURIComponent(searchQuery)}&key=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.items && data.items.length > 0) {
      return data.items[0].id.videoId;
    }
  } catch (error) {
    console.error("YouTube Search fetch failed:", error);
  }
  
  return null;
};
