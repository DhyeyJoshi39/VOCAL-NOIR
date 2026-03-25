import React, { useEffect } from 'react';
import usePlayerStore from '../store/usePlayerStore';
import YouTube from 'react-youtube';
import { Link } from 'react-router-dom';
import './GlassPlayer.css';

const GlassPlayer = () => {
  const { 
    currentTrack, 
    isPlaying, 
    togglePlay, 
    toggleNowPlaying, 
    volume, 
    setVolume,
    youtubeVideoId,
    setYoutubePlayerInstance,
    youtubePlayerInstance,
    nextTrack,
    prevTrack,
    toggleLyrics,
    toggleQueue
  } = usePlayerStore();

  // Dynamically sync HUD master volume control back down to YouTube SDK inner instance
  useEffect(() => {
    if (youtubePlayerInstance) {
      youtubePlayerInstance.setVolume(volume);
    }
  }, [volume, youtubePlayerInstance]);

  return (
    <div className="glass-panel glass-player cursor-pointer" onClick={toggleNowPlaying}>
      
      {/* Invisible YouTube Web Audio Engine Proxy */}
      <div className="absolute w-[1px] h-[1px] overflow-hidden pointer-events-none opacity-0 -z-50">
         {youtubeVideoId && (
            <YouTube 
                videoId={youtubeVideoId} 
                opts={{ 
                    height: '0', 
                    width: '0', 
                    playerVars: { 
                        autoplay: 1, // Start implicitly upon fetching ID
                        controls: 0,
                        disablekb: 1,
                        fs: 0,
                        iv_load_policy: 3
                    } 
                }} 
                onReady={(e) => {
                    setYoutubePlayerInstance(e.target);
                    e.target.setVolume(volume);
                    // Match visual global play state
                    if (isPlaying) {
                        e.target.playVideo();
                    } else {
                        e.target.pauseVideo();
                    }
                }}
            />
         )}
      </div>

      <div className="player-now-playing flex items-center gap-4">
        <img src={currentTrack.cover} alt="Now Playing" className="player-art w-14 h-14 rounded-lg object-cover" />
        <div className="player-info flex flex-col">
          <span className="body-md player-title font-bold text-white">{currentTrack.title}</span>
          <Link to="/profile" className="label-sm player-artist text-neutral-400 hover:text-white hover:underline transition-all" onClick={e => e.stopPropagation()}>{currentTrack.artist}</Link>
        </div>
      </div>
      
      <div className="player-controls flex items-center gap-6" onClick={e => e.stopPropagation()}>
        <button className="control-btn material-symbols-outlined text-white/70 hover:text-white transition-colors" onClick={(e) => { e.stopPropagation(); prevTrack(); }}>skip_previous</button>
        <button className="control-btn play-btn w-12 h-12 bg-primary text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform" onClick={(e) => { e.stopPropagation(); togglePlay(); }}>
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            {isPlaying ? 'pause' : 'play_arrow'}
          </span>
        </button>
        <button className="control-btn material-symbols-outlined text-white/70 hover:text-white transition-colors" onClick={(e) => { e.stopPropagation(); nextTrack(); }}>skip_next</button>
      </div>
      
      <div className="player-volume hidden md:flex items-center gap-3 w-48 justify-end" onClick={e => e.stopPropagation()}>
         <button onClick={toggleLyrics} className="hover:text-white text-white/40 transition-colors"><span className="material-symbols-outlined text-sm">lyrics</span></button>
         <button onClick={toggleQueue} className="hover:text-white text-white/40 transition-colors"><span className="material-symbols-outlined text-sm">queue_music</span></button>

         <span className="material-symbols-outlined text-white/40 text-sm">volume_up</span>
         <input 
            type="range" 
            min="0" max="100" 
            value={volume} 
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-white"
            style={{ background: `linear-gradient(to right, white ${volume}%, rgba(255,255,255,0.2) ${volume}%)` }}
         />
      </div>
    </div>
  );
};

export default GlassPlayer;
