import React from 'react';
import { Link } from 'react-router-dom';
import usePlayerStore from '../store/usePlayerStore';
import './LyricsViewbySidhuMooseWala.css';

export default function LyricsViewbySidhuMooseWala() {
  const { currentTrack, toggleLyrics } = usePlayerStore();
  return (
    <div className="LyricsViewbySidhuMooseWala-screen w-full h-full">
      

<div className="fixed inset-0 z-0">
<div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&amp;w=2070&amp;auto=format&amp;fit=crop')] bg-cover bg-center scale-110 blur-[100px] opacity-40" data-alt="Atmospheric dark music album background"></div>
<div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background"></div>
<div className="absolute inset-0 bg-radial-gradient from-primary/10 to-transparent"></div>
</div>

<aside className="fixed left-0 top-0 h-full w-64 z-50 bg-neutral-900/60 backdrop-blur-3xl shadow-[0_0_40px_rgba(208,149,255,0.06)] flex flex-col h-full py-8 font-['Space_Grotesk'] tracking-tight">
<div className="px-8 mb-10">
<h1 className="text-2xl font-bold tracking-tighter text-purple-400 dark:text-purple-300">Vocal Noir</h1>
<p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-1">Premium Tier</p>
</div>
<nav className="flex-1 space-y-1">
<Link  className="text-neutral-500 hover:text-neutral-200 flex items-center gap-4 py-3 px-8 transition-colors hover:bg-neutral-800/30"  to="/home" >
<span className="material-symbols-outlined" data-icon="home">home</span>
<span className="font-medium">Home</span>
</Link>
<Link  className="text-neutral-500 hover:text-neutral-200 flex items-center gap-4 py-3 px-8 transition-colors hover:bg-neutral-800/30"  to="/search" >
<span className="material-symbols-outlined" data-icon="search">search</span>
<span className="font-medium">Search</span>
</Link>
<Link  className="text-neutral-500 hover:text-neutral-200 flex items-center gap-4 py-3 px-8 transition-colors hover:bg-neutral-800/30"  to="/liked-songs" >
<span className="material-symbols-outlined" data-icon="library_music">library_music</span>
<span className="font-medium">Library</span>
</Link>
<Link  className="text-neutral-500 hover:text-neutral-200 flex items-center gap-4 py-3 px-8 transition-colors hover:bg-neutral-800/30"  to="/home" >
<span className="material-symbols-outlined" data-icon="album">album</span>
<span className="font-medium">Collections</span>
</Link>
<Link  className="text-neutral-500 hover:text-neutral-200 flex items-center gap-4 py-3 px-8 transition-colors hover:bg-neutral-800/30"  to="/home" >
<span className="material-symbols-outlined" data-icon="mic_external_on">mic_external_on</span>
<span className="font-medium">Studio</span>
</Link>
</nav>
<div className="px-6 mt-auto">
<div className="p-4 rounded-xl bg-neutral-800/40 border border-white/5 group cursor-pointer hover:bg-neutral-800/60 transition-all">
<div className="flex items-center gap-3 mb-3">
<img alt="User profile with neon glow" className="w-10 h-10 rounded-full border-2 border-primary/20" data-alt="Neon glowing user profile portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjumwqfq38rsCuXSOod_AJL004WfGl845kSyQZv7qGWME2Z3UlLWjOjMyEiA3jRc5MgfUJlSaXNnGgth7QWbiWbaJgHGZLKiXcPHgksnIwj3RaIvn_9XjzcBocW2fdqYGQ1hpUeyoZ_N-A4Vv8PGBJ4h_bcdld1hEmJxEoackQhrE9S0ps4_Sd8mG5akSUmmZMEQQ8Osl2derlM3wlSuXF0gvpoOxhQALn5uDoycLszdY63dRAtja26GsHiD-L5jCGevL4MPEGY28"/>
<div>
<p className="text-sm font-bold text-white">Alex Rivera</p>
<p className="text-xs text-primary">Pro Member</p>
</div>
</div>
<button className="w-full py-2 bg-primary text-on-primary text-xs font-bold rounded-lg uppercase tracking-wider scale-98 active:opacity-80 transition-transform">Upgrade to Pro</button>
</div>
</div>
</aside>

<main className="ml-64 relative z-10 h-screen flex flex-col">

<header className="flex justify-between items-center w-full px-12 py-8 bg-transparent z-40">
<div className="flex items-center gap-8">
<span className="text-xl font-black text-white font-['Space_Grotesk']">Sonic Gallery</span>
<nav className="hidden md:flex items-center gap-6 font-['Space_Grotesk'] uppercase text-[10px] tracking-[0.3em]">
<Link  className="text-cyan-400 transition-colors"  to="#" >Lyrics</Link>
<Link  className="text-neutral-400 hover:text-cyan-400 transition-colors"  to="/profile" >Artist</Link>
<Link  className="text-neutral-400 hover:text-cyan-400 transition-colors"  to="/home" >Credits</Link>
</nav>
</div>
<div className="flex items-center gap-6">
<div className="flex items-center gap-4">
<button onClick={toggleLyrics} className="material-symbols-outlined text-white hover:text-cyan-400 transition-colors cursor-pointer bg-white/10 p-2 rounded-full backdrop-blur-md">close</button>
<span className="material-symbols-outlined text-neutral-400 hover:text-cyan-400 transition-colors cursor-pointer" data-icon="cast">cast</span>
<span className="material-symbols-outlined text-neutral-400 hover:text-cyan-400 transition-colors cursor-pointer" data-icon="more_vert">more_vert</span>
</div>
</div>
</header>

<section className="flex-1 px-12 grid grid-cols-12 gap-8 items-center overflow-hidden">

<div className="col-span-4 flex flex-col items-center justify-center">
<div className="relative group">

<div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

<div className="relative w-80 h-80 rounded-full bg-neutral-900 shadow-2xl overflow-hidden border-8 border-neutral-800/50 flex items-center justify-center animate-[spin_20s_linear_infinite]">
<div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
<img alt={`${currentTrack?.artist} - ${currentTrack?.title}`} className="w-48 h-48 rounded-full object-cover border-4 border-neutral-900" src={currentTrack?.coverUrl || currentTrack?.cover}/>

<div className="absolute w-4 h-4 bg-background rounded-full border-2 border-neutral-700"></div>
</div>
</div>
<div className="mt-12 text-center space-y-2">
<h2 className="text-4xl font-black font-headline tracking-tighter text-white">{currentTrack?.title}</h2>
<p className="text-primary font-headline tracking-widest uppercase text-sm">{currentTrack?.artist}</p>
<div className="flex items-center justify-center gap-2 mt-4">
<span className="px-2 py-1 bg-surface-container-high text-[10px] rounded font-mono text-secondary-dim border border-white/5">92 BPM</span>
<span className="px-2 py-1 bg-surface-container-high text-[10px] rounded font-mono text-tertiary border border-white/5">Dolby Atmos</span>
</div>
</div>
</div>

<div className="col-span-8 h-full flex flex-col justify-center lyrics-gradient-mask overflow-y-auto pr-12">
<div className="space-y-12 py-32 font-headline whitespace-pre-wrap">
<p className="text-4xl font-medium text-white transition-all duration-500 cursor-default leading-loose">
{currentTrack?.lyrics || "Lyrics not available for this track."}
</p>
</div>
</div>
</section>

<footer className="fixed bottom-0 right-0 left-64 z-50 h-32 bg-neutral-900/60 backdrop-blur-[30px] shadow-[0_-10px_40px_rgba(208,149,255,0.06)] flex flex-col items-center justify-center px-12">

<div className="w-full max-w-4xl flex items-center gap-4 mb-4">
<span className="text-[10px] font-mono text-neutral-500 w-10 text-right">02:14</span>
<div className="flex-1 h-1 bg-neutral-800 rounded-full relative group cursor-pointer">
<div className="absolute left-0 top-0 h-full w-[65%] bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_10px_rgba(0,244,254,0.4)]"></div>
<div className="absolute left-[65%] top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"></div>
</div>
<span className="text-[10px] font-mono text-neutral-500 w-10">04:32</span>
</div>

<div className="w-full max-w-5xl flex items-center justify-between">

<div className="flex items-center gap-4 w-1/4">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-neutral-400 hover:text-primary transition-colors cursor-pointer" data-icon="favorite">favorite</span>
<span className="material-symbols-outlined text-neutral-400 hover:text-primary transition-colors cursor-pointer" data-icon="playlist_add">playlist_add</span>
</div>
</div>

<div className="flex items-center gap-10">
<span className="material-symbols-outlined text-neutral-400 text-2xl hover:text-white transition-colors cursor-pointer" data-icon="shuffle">shuffle</span>
<span className="material-symbols-outlined text-white text-3xl hover:text-primary transition-colors cursor-pointer" data-icon="skip_previous">skip_previous</span>
<button className="w-16 h-16 bg-white text-neutral-900 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-transform shadow-2xl">
<span className="material-symbols-outlined text-4xl" data-icon="pause" style={{ fontVariationSettings: "'FILL' 1" }}>pause</span>
</button>
<span className="material-symbols-outlined text-white text-3xl hover:text-primary transition-colors cursor-pointer" data-icon="skip_next">skip_next</span>
<span className="material-symbols-outlined text-primary text-2xl hover:text-white transition-colors cursor-pointer" data-icon="repeat">repeat</span>
</div>

<div className="flex items-center justify-end gap-6 w-1/4">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-neutral-400 text-xl" data-icon="volume_up">volume_up</span>
<div className="w-24 h-1 bg-neutral-800 rounded-full overflow-hidden">
<div className="w-2/3 h-full bg-neutral-400"></div>
</div>
</div>
<span className="material-symbols-outlined text-secondary-dim text-2xl" data-icon="format_quote" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
<span className="material-symbols-outlined text-neutral-400 text-2xl hover:text-white cursor-pointer" data-icon="queue_music">queue_music</span>
</div>
</div>
</footer>
</main>

<div className="fixed top-12 right-12 z-[60] flex items-center gap-2 bg-secondary/10 border border-secondary/20 px-3 py-1 rounded-full">
<span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
<span className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] font-headline">Sync Active</span>
</div>

    </div>
  );
}
