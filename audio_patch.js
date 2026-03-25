import fs from 'fs';

let glassCode = fs.readFileSync('src/components/GlassPlayer.jsx', 'utf8');
glassCode = glassCode.replace(
  "import React from 'react';", 
  "import React, { useRef, useEffect } from 'react';"
);
glassCode = glassCode.replace(
  "const GlassPlayer = () => {\n  const { currentTrack, isPlaying, togglePlay, toggleNowPlaying, volume, setVolume } = usePlayerStore();",
`const GlassPlayer = () => {
  const { currentTrack, isPlaying, togglePlay, toggleNowPlaying, volume, setVolume } = usePlayerStore();
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);`
);
glassCode = glassCode.replace(
  '<div className="glass-panel glass-player cursor-pointer" onClick={toggleNowPlaying}>',
  `<div className="glass-panel glass-player cursor-pointer" onClick={toggleNowPlaying}>
      <audio ref={audioRef} src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" className="hidden" loop />`
);
fs.writeFileSync('src/components/GlassPlayer.jsx', glassCode);

let storeCode = fs.readFileSync('src/store/usePlayerStore.js', 'utf8');
storeCode = storeCode.replace('volume: 50,', 'volume: 50,\n  queue: [],');
storeCode = storeCode.replace(
  'playTrack: (track) => set({ currentTrack: track, isPlaying: true }),',
  `playTrack: (track) => set({ currentTrack: track, isPlaying: true }),
  setTrack: (track) => set({ currentTrack: track, isPlaying: true }),
  addToQueue: (track) => set((state) => ({ queue: [...state.queue, track] })),`
);
fs.writeFileSync('src/store/usePlayerStore.js', storeCode);

let homeCode = fs.readFileSync('src/screens/HomeDiscoverFeedVocalNoir.jsx', 'utf8');
homeCode = homeCode.replace(
  `  const [filteredTracks, setFilteredTracks] = useState([]);
  const { playTrack, fetchInitialData, isBootstrapped, recentTracks, madeForYouTracks } = usePlayerStore();`,
  `  const [filteredTracks, setFilteredTracks] = useState([]);
  const [activeMenuIndex, setActiveMenuIndex] = useState(null);
  const { setTrack, addToQueue, playTrack, fetchInitialData, isBootstrapped, recentTracks, madeForYouTracks } = usePlayerStore();`
);

const oldFilterMap = `{filteredTracks.map((track, i) => (
        <div key={i} onClick={() => playTrack(track)} className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low hover:bg-white/5 transition-colors cursor-pointer group border border-transparent hover:border-white/10">
          <div className="flex items-center gap-6">
            <span className="text-neutral-500 font-headline text-lg w-6 text-center">{i + 1}</span>
            <img src={track.cover} className="w-16 h-16 rounded-md object-cover" alt={track.title} />
            <div className="flex flex-col">
              <span className="text-white font-bold font-headline text-lg group-hover:text-primary transition-colors">{track.title}</span>
              <span className="text-neutral-400 text-sm">{track.artist}</span>
            </div>
          </div>
          <span className="text-neutral-500 text-sm hidden md:block">{track.album}</span>
          <button className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
          </button>
        </div>
      ))}`;

const newFilterMap = `{filteredTracks.map((track, i) => (
        <div key={i} onClick={() => setTrack(track)} className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low hover:bg-white/5 transition-colors cursor-pointer group border border-transparent hover:border-white/10 relative">
          <div className="flex items-center gap-6">
            <span className="text-neutral-500 font-headline text-lg w-6 text-center">{i + 1}</span>
            <img src={track.cover} className="w-16 h-16 rounded-md object-cover" alt={track.title} />
            <div className="flex flex-col">
              <span className="text-white font-bold font-headline text-lg group-hover:text-primary transition-colors">{track.title}</span>
              <span className="text-neutral-400 text-sm">{track.artist}</span>
            </div>
          </div>
          <span className="text-neutral-500 text-sm hidden md:block">{track.album}</span>
          
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 mr-4" onClick={(e) => { e.stopPropagation(); setTrack(track); }}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
            </button>
            <div className="relative">
              <button 
                className="text-neutral-500 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMenuIndex(activeMenuIndex === i ? null : i);
                }}
              >
                <span className="material-symbols-outlined">more_vert</span>
              </button>
              
              {activeMenuIndex === i && (
                <div className="absolute right-0 mt-2 w-48 bg-neutral-800 rounded-xl shadow-2xl border border-white/10 z-50 py-2" onClick={e => e.stopPropagation()}>
                  <button 
                    className="w-full text-left px-4 py-3 hover:bg-white/10 text-white font-headline text-sm transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToQueue(track);
                      setActiveMenuIndex(null);
                    }}
                  >
                    Add to Queue
                  </button>
                  <button 
                    className="w-full text-left px-4 py-3 hover:bg-white/10 text-white font-headline text-sm transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      console.log('Added to playlist: ', track.title);
                      setActiveMenuIndex(null);
                    }}
                  >
                    Add to Playlist
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}`;
      
homeCode = homeCode.replace(oldFilterMap, newFilterMap);

homeCode = homeCode.replace(/onClick=\{\(\) => playTrack\(track\)\}/g, "onClick={() => setTrack(track)}");

homeCode = homeCode.replace('<div className="HomeDiscoverFeedVocalNoir-screen w-full h-full">', '<div className="HomeDiscoverFeedVocalNoir-screen w-full h-full" onClick={() => setActiveMenuIndex(null)}>');

fs.writeFileSync('src/screens/HomeDiscoverFeedVocalNoir.jsx', homeCode);
console.log("Audio Engine and Context Menu injected smoothly!");
