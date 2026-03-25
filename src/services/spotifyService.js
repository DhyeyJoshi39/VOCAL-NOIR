let cachedToken = null;
let tokenExpirationTime = null;

export const getAccessToken = async () => {
  if (cachedToken && tokenExpirationTime && Date.now() < tokenExpirationTime) {
    return cachedToken;
  }

  const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
  const clientSecret = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret || clientId === 'your_spotify_client_id_here') {
    console.warn("Spotify API keys are missing or not configured in .env.local. Search will fail.");
    return null;
  }

  try {
    const response = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': 'Basic ' + btoa(`${clientId}:${clientSecret}`)
      },
      body: 'grant_type=client_credentials'
    });

    const data = await response.json();
    if (data.access_token) {
      cachedToken = data.access_token;
      // Expire token 5 minutes before actual expiration (3600 seconds) for safety buffer
      tokenExpirationTime = Date.now() + (data.expires_in - 300) * 1000;
      return cachedToken;
    }
  } catch (error) {
    console.error("Spotify API Auth failed:", error);
  }
  return null;
};

export const searchTracks = async (query) => {
  if (!query) return [];
  const token = await getAccessToken();
  if (!token) return [];

  try {
    const response = await fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=10`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await response.json();
    if (data.tracks && data.tracks.items) {
      return data.tracks.items.map(track => ({
        id: track.id,
        title: track.name,
        artist: track.artists.map(a => a.name).join(', '),
        album: track.album.name,
        cover: track.album.images[0]?.url || '',
        duration: track.duration_ms
      }));
    }
  } catch(error) {
    console.error("Spotify track search failed:", error);
  }
  return [];
};

export const getAudioFeatures = async (trackId) => {
  const token = await getAccessToken();
  if (!token) return null;

  try {
    const response = await fetch(`https://api.spotify.com/v1/audio-features/${trackId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await response.json();
  } catch(error) {
    console.error("Spotify audio features fetch failed:", error);
  }
  return null;
};
