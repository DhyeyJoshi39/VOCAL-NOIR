import { create } from 'zustand';
import { searchTracks } from '../services/spotifyService';

const defaultQueue = [
  { id: 'track_1', title: '295', artist: 'Sidhu Moose Wala', lyrics: `Dass putt tera kaun vich rukk pauga
Jehda piche murh ke tu kade vekhya ni
Jehda kare badmashi ohnu thoke rabb vi
Jehda jhukda ni ohnu fer roke rabb vi
Maut di umeed vich jinna painda ae
Ethe 295 jina nu kutt denda ae`, coverUrl: 'https://placehold.co/400x400/1a1a1a/ffffff?text=295', duration: '4:30', audioSrc: '/assets/audio/dummy-track.mp3' },
  { id: 'track_2', title: 'Softly', artist: 'Karan Aujla', lyrics: `Gaddi teri nivi karake
Rakhda ae munda ni bhulekhe
... [Hardcoded Softly Lyrics]`, coverUrl: 'https://placehold.co/400x400/2a2a2a/ffffff?text=Softly', duration: '2:35', audioSrc: '/assets/audio/dummy-track.mp3' },
  { id: 'track_3', title: 'Winning Speech', artist: 'Karan Aujla', lyrics: `Jatt di winning speech sun
Vekh lawaage kiven na hundi
... [Hardcoded Winning Speech Lyrics]`, coverUrl: 'https://placehold.co/400x400/3a3a3a/ffffff?text=Winning+Speech', duration: '3:12', audioSrc: '/assets/audio/dummy-track.mp3' },
  { id: 'track_4', title: 'So High', artist: 'Sidhu Moose Wala', lyrics: `Tenu akha ch vassa
Dil ch wasawa
... [Hardcoded So High Lyrics]`, coverUrl: 'https://placehold.co/400x400/4a4a4a/ffffff?text=So+High', duration: '3:58', audioSrc: '/assets/audio/dummy-track.mp3' }
];

const usePlayerStore = create((set, get) => ({
  isPlaying: false,
  currentTrack: defaultQueue[0],
  volume: 50,
  queue: defaultQueue,
  currentIndex: 0,
  isShuffle: false,
  isQueueExpanded: false,
  
  // YouTube Extension Data
  youtubeVideoId: null,
  youtubePlayerInstance: null,
  audio: typeof window !== 'undefined' ? new window.Audio() : null,

  isNowPlayingExpanded: false,
  isLyricsExpanded: false,
  isLogoutModalOpen: false,

  // Async Boot State
  madeForYouTracks: [],
  recentTracks: [],
  isBootstrapped: false,

  // UI Standard Actions
  setVolume: (v) => set({ volume: v }),
  
  toggleNowPlaying: () => set((state) => ({ isNowPlayingExpanded: !state.isNowPlayingExpanded, isLyricsExpanded: false, isQueueExpanded: false })),
  toggleLyrics: () => set((state) => ({ isLyricsExpanded: !state.isLyricsExpanded, isNowPlayingExpanded: false, isQueueExpanded: false })),
  toggleLogoutModal: () => set((state) => ({ isLogoutModalOpen: !state.isLogoutModalOpen })),
  toggleQueue: () => set((state) => ({ isQueueExpanded: !state.isQueueExpanded, isNowPlayingExpanded: false, isLyricsExpanded: false })),
  closeOverlays: () => set({ isNowPlayingExpanded: false, isLyricsExpanded: false, isQueueExpanded: false, isLogoutModalOpen: false }),
  addToQueue: (track) => set((state) => {
    const newQueue = [...state.queue, track];
    // Auto-start queue sequence if 1st song
    if (newQueue.length === 1 && !state.isPlaying) {
        get().setTrack(track);
        return { queue: newQueue, currentIndex: 0 };
    }
    return { queue: newQueue };
  }),
  nextTrack: () => set((state) => {
    if (state.queue.length === 0) return state;
    let idx = state.isShuffle ? Math.floor(Math.random() * state.queue.length) : (state.currentIndex + 1) % state.queue.length;
    get().setTrack(state.queue[idx]);
    return { currentIndex: idx };
  }),
  prevTrack: () => set((state) => {
    if (state.queue.length === 0) return state;
    let idx = state.currentIndex - 1;
    if (idx < 0) idx = state.queue.length - 1;
    get().setTrack(state.queue[idx]);
    return { currentIndex: idx };
  }),
  
  jumpToTrack: (index) => set((state) => {
    if (index >= 0 && index < state.queue.length) {
      get().setTrack(state.queue[index]);
      return { currentIndex: index, isPlaying: true };
    }
    return state;
  }),
  
  // YouTube Extension API Controls
  setYoutubePlayerInstance: (instance) => set({ youtubePlayerInstance: instance }),
  setYoutubeVideoId: (id) => set({ youtubeVideoId: id }),

  play: () => set((state) => {
    if (state.youtubePlayerInstance) state.youtubePlayerInstance.playVideo();
    if (state.audio) {
      if (!state.audio.src && state.currentTrack?.audioSrc) state.audio.src = state.currentTrack.audioSrc;
      state.audio.play().catch(e => console.log(e));
    }
    return { isPlaying: true };
  }),
  
  pause: () => set((state) => {
    if (state.youtubePlayerInstance) state.youtubePlayerInstance.pauseVideo();
    if (state.audio) state.audio.pause();
    return { isPlaying: false };
  }),

  toggleShuffle: () => set((state) => ({ isShuffle: !state.isShuffle })),
  togglePlay: () => set((state) => {
    const nextPlayState = !state.isPlaying;
    if (state.youtubePlayerInstance) {
      if (nextPlayState) {
        state.youtubePlayerInstance.playVideo();
      } else {
        state.youtubePlayerInstance.pauseVideo();
      }
    }
    if (state.audio) {
      if (!state.audio.src && state.currentTrack?.audioSrc) state.audio.src = state.currentTrack.audioSrc;
      if (nextPlayState) state.audio.play().catch(e => console.log(e));
      else state.audio.pause();
    }
    return { isPlaying: nextPlayState };
  }),

  setTrack: async (track) => {
    // 1. Instantly trigger visual UI changes
    set({ currentTrack: track, isPlaying: true, youtubeVideoId: null });
    const { audio } = get();
    if (audio) {
      audio.src = track.audioSrc || '';
      audio.play().catch(e => console.log(e));
    }
    
    // 2. Fetch invisible youtube video ID wrapper
    try {
      const { getAudioStreamId } = await import('../services/youtubeService');
      const videoId = await getAudioStreamId(`${track.title} ${track.artist} official audio lyrics`);
      set({ youtubeVideoId: videoId });
    } catch(err) {
      console.error("Failed to map track to youtube video stream: ", err);
    }
  },
  
  playTrack: async (track) => {
    // Legacy alias to protect earlier routes
    await get().setTrack(track);
  },

  // Spotify Init Bootstrapper
  fetchInitialData: async () => {
    if (get().isBootstrapped) return;
    set({ isBootstrapped: true });

    try {
      const sidhuResults = await searchTracks('295 Sidhu Moose Wala');
      const karanResults = await searchTracks('Softly Karan Aujla');
      
      const madeForYou = [];
      const recent = [];
      
      if (sidhuResults.length > 0) recent.push(sidhuResults[0]);
      if (karanResults.length > 0) madeForYou.push(karanResults[0]);
      
      const extraResults = await searchTracks('Excuses Ap Dhillon');
      if (extraResults.length > 0) {
          recent.push(extraResults[0]);
          madeForYou.push(extraResults[0]);
      }
      
      const genericResults = await searchTracks('G.O.A.T Diljit Dosanjh');
      if (genericResults.length > 0) {
          recent.push(genericResults[0]);
          madeForYou.push(genericResults[0]);
      }

      set({ madeForYouTracks: madeForYou, recentTracks: recent });
    } catch (err) {
      console.error('Failed to fetch initial Spotify payload', err);
    }
  }
}));

export default usePlayerStore;
