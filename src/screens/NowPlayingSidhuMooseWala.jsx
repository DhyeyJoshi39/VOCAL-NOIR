import React, { useState, useEffect } from 'react';
import usePlayerStore from '../store/usePlayerStore';
import { Link } from 'react-router-dom';
import LyricsViewbySidhuMooseWala from './LyricsViewbySidhuMooseWala';
import './NowPlayingSidhuMooseWala.css';

export default function NowPlayingSidhuMooseWala() {
  const { currentTrack, isPlaying, togglePlay, nextTrack, prevTrack, isShuffle, toggleShuffle, isLyricsExpanded, toggleLyrics, audio, youtubePlayerInstance } = usePlayerStore();
  
  const [progress, setProgress] = useState(0);
  const [currentTimeStr, setCurrentTimeStr] = useState('0:00');
  const [durationStr, setDurationStr] = useState('0:00');

  useEffect(() => {
    let intervalId;
    
    const updateProgress = () => {
      let currentT = 0;
      let durationT = 0;
      
      // Prefer YouTube instance if available and playing
      if (youtubePlayerInstance && typeof youtubePlayerInstance.getDuration === 'function') {
         currentT = youtubePlayerInstance.getCurrentTime() || 0;
         durationT = youtubePlayerInstance.getDuration() || 0;
      } else if (audio && audio.duration && !isNaN(audio.duration)) {
         currentT = audio.currentTime;
         durationT = audio.duration;
      }
      
      if (durationT > 0) {
        setProgress((currentT / durationT) * 100);
        
        const curMins = Math.floor(currentT / 60);
        const curSecs = Math.floor(currentT % 60);
        setCurrentTimeStr(`${curMins}:${curSecs < 10 ? '0' : ''}${curSecs}`);
        
        const durMins = Math.floor(durationT / 60);
        const durSecs = Math.floor(durationT % 60);
        setDurationStr(`${durMins}:${durSecs < 10 ? '0' : ''}${durSecs}`);
      }
    };

    // Use interval to poll since YouTube doesn't have a timeupdate event
    intervalId = setInterval(updateProgress, 500);
    
    if (audio) {
      audio.addEventListener('timeupdate', updateProgress);
      audio.addEventListener('loadedmetadata', updateProgress);
    }
    
    return () => {
      clearInterval(intervalId);
      if (audio) {
        audio.removeEventListener('timeupdate', updateProgress);
        audio.removeEventListener('loadedmetadata', updateProgress);
      }
    };
  }, [audio, youtubePlayerInstance, isPlaying]);
  return (
    <div className="NowPlayingSidhuMooseWala-screen w-full h-full">
      

<div className="fixed inset-0 z-0 pointer-events-none">
<div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary/20 blur-[150px] rounded-full"></div>
<div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-tertiary/10 blur-[150px] rounded-full"></div>
<div className="absolute inset-0 bg-background/60"></div>
</div>

<aside className="h-screen w-72 fixed left-0 top-0 flex flex-col p-8 gap-y-6 bg-neutral-900/60 backdrop-blur-3xl z-50 font-['Space_Grotesk'] tracking-tight shadow-[0_0_40px_rgba(208,149,255,0.06)]">
<div className="text-3xl font-bold tracking-tighter text-white uppercase mb-4">Vocal Noir</div>
<nav className="flex flex-col gap-y-4">
<Link  className="flex items-center gap-x-4 text-neutral-500 hover:text-neutral-200 transition-colors duration-300"  to="/home" >
<span className="material-symbols-outlined" data-icon="home">home</span>
<span>Home</span>
</Link>
<Link  className="flex items-center gap-x-4 text-neutral-500 hover:text-neutral-200 transition-colors duration-300"  to="/search" >
<span className="material-symbols-outlined" data-icon="search">search</span>
<span>Search</span>
</Link>
<Link  className="flex items-center gap-x-4 text-neutral-500 hover:text-neutral-200 transition-colors duration-300"  to="/liked-songs" >
<span className="material-symbols-outlined" data-icon="library_music">library_music</span>
<span>Library</span>
</Link>
<Link  className="flex items-center gap-x-4 text-white font-bold scale-105 transition-transform"  to="/home" >
<span className="material-symbols-outlined" data-icon="play_circle">play_circle</span>
<span>Now Playing</span>
</Link>
</nav>
<div className="mt-auto pt-8 border-t border-white/5">
<div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors duration-300">
<img className="w-10 h-10 rounded-full object-cover" data-alt="User profile avatar close up photo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3m7JrSWskfrpYIFz2iib_zp4RihqrE24Z-piUk9P7XguCuAd-H5vmqFnMK7vOTsCdIcADPIQ-shjHcKNsx3GpAxd1dTsgAy1Ao0y9aWq3Xhn7A49lCIb8Lmp22ENOUJjgrjJjqn9Paaf4SmOuJUZcJWLseatOt8OEreGn44k97mjrsVddOYu002DGx3TXzudImHQg2hMylPpfn0Vsu6ZR-mUaDKKGGgqax7A1ihsj8N2lCovie3Dy8IOvw0cX6i17YiMnQw7Zecs"/>
<div className="flex flex-col">
<span className="text-sm font-bold text-white">Vocal Artist</span>
<span className="text-xs text-neutral-500">Premium Gallery</span>
</div>
</div>
</div>
</aside>

<header className="fixed top-0 right-0 w-[calc(100%-18rem)] z-40 flex justify-between items-center h-20 px-12 bg-transparent font-['Space_Grotesk'] font-medium">
<div className="flex items-center gap-6">
<span className="text-white text-sm tracking-widest uppercase opacity-60">Curated Exhibit • No. 295</span>
</div>
<div className="flex items-center gap-6">
<button className="text-white hover:opacity-80 transition-opacity active:scale-95">
<span className="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<button className="text-white hover:opacity-80 transition-opacity active:scale-95">
<Link to="/settings"><span className="material-symbols-outlined"   data-icon="settings" >settings</span></Link>
</button>
</div>
</header>

<main className="ml-72 pt-20 pb-24 h-screen flex flex-col items-center justify-center px-12 relative z-10">

<div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

<div className="relative group">
<div className="absolute -inset-4 bg-primary/20 blur-3xl opacity-50 rounded-full scale-75 group-hover:scale-100 transition-transform duration-700"></div>
<div className="relative aspect-square w-full max-w-[500px] mx-auto overflow-hidden rounded-xl sonic-glow border border-white/10">
<img className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" alt="Album Art" src={currentTrack?.coverUrl || currentTrack?.cover}/>
</div>
</div>

<div className="flex flex-col justify-center text-left space-y-8">
<div className="space-y-2">
<span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-[0.6875rem] font-bold tracking-[0.2em] uppercase mb-4 border border-primary/20">Currently Exhibiting</span>
<h1 className="font-headline text-6xl md:text-8xl font-black tracking-tighter text-white leading-tight">{currentTrack.title}</h1>
<p className="font-headline text-2xl md:text-3xl text-primary font-medium opacity-90">{currentTrack.artist}</p>
</div>

<div onClick={toggleLyrics} className="glass-panel p-6 rounded-xl border border-white/5 space-y-3 max-w-md cursor-pointer hover:bg-white/5 transition-colors">
<p className="text-on-surface/40 text-lg italic leading-relaxed font-light line-clamp-3">{currentTrack?.lyrics || "Lyrics not available..."}</p>
</div>

<div className="space-y-4 pt-4">
<div className="relative w-full group">
  <input 
    type="range" 
    min="0" 
    max="100" 
    value={progress || 0}
    onChange={(e) => {
      const newPercent = e.target.value;
      setProgress(newPercent);
      
      if (youtubePlayerInstance && typeof youtubePlayerInstance.getDuration === 'function') {
         const ytDuration = youtubePlayerInstance.getDuration();
         if (ytDuration > 0) {
            const newTime = (newPercent / 100) * ytDuration;
            youtubePlayerInstance.seekTo(newTime, true);
         }
      } else if (audio && audio.duration) {
        const newTime = (newPercent / 100) * audio.duration;
        audio.currentTime = newTime;
      }
    }}
    className="absolute top-0 left-0 w-full h-1.5 z-[100] opacity-0 cursor-pointer" 
  />
  <div className="relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden pointer-events-none">
    <div className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_15px_rgba(208,149,255,0.5)] transition-all duration-100" style={{ width: `${progress}%` }}></div>
  </div>
</div>
<div className="flex justify-between font-label text-[0.6875rem] tracking-widest text-neutral-500 font-bold uppercase">
<span>{currentTimeStr !== '0:00' ? currentTimeStr : '0:00'}</span>
<span>{durationStr !== '0:00' ? durationStr : (currentTrack?.duration || '0:00')}</span>
</div>
</div>

<div className="flex items-center gap-x-10">
<button className={`hover:text-primary transition-colors active:scale-90 ${isShuffle ? 'text-primary' : 'text-white'}`} onClick={toggleShuffle}>
<span className="material-symbols-outlined text-3xl" data-icon="shuffle">shuffle</span>
</button>
<button className="text-white hover:text-primary transition-colors active:scale-90" onClick={prevTrack}>
<span className="material-symbols-outlined text-4xl" data-icon="skip_previous">skip_previous</span>
</button>
<button className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-on-primary hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_0_30px_rgba(208,149,255,0.4)]" onClick={togglePlay}>
<span className="material-symbols-outlined text-5xl font-variation-settings-fill" style={{ fontVariationSettings: "'FILL' 1" }}>{isPlaying ? 'pause' : 'play_arrow'}</span>
</button>
<button className="text-white hover:text-primary transition-colors active:scale-90" onClick={nextTrack}>
<span className="material-symbols-outlined text-4xl" data-icon="skip_next">skip_next</span>
</button>
<button className="text-white hover:text-primary transition-colors active:scale-90" onClick={toggleLyrics}>
<span className="material-symbols-outlined text-3xl" data-icon="lyrics">lyrics</span>
</button>
<button className="text-primary hover:text-primary-container transition-colors active:scale-90">
<span className="material-symbols-outlined text-3xl" data-icon="repeat">repeat</span>
</button>
</div>
</div>
</div>
</main>

      {/* Dynamic Lyrics Full-Screen Overlay */}
      <div className={`absolute inset-0 z-[120] transition-all duration-700 ease-in-out transform origin-bottom ${isLyricsExpanded ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'}`}>
        <LyricsViewbySidhuMooseWala />
      </div>





    </div>
  );
}
