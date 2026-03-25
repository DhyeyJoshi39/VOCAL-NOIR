import React from 'react';
import { Link } from 'react-router-dom';
import usePlayerStore from '../store/usePlayerStore';
import './QueueUpNext.css';

export default function QueueUpNext() {
  const { queue, currentTrack, jumpToTrack } = usePlayerStore();
  return (
    <div className="QueueUpNext-screen w-full h-full">
      

<nav className="h-screen w-72 fixed left-0 top-0 bg-neutral-900/60 backdrop-blur-3xl flex flex-col p-8 gap-y-6 z-50 shadow-[0_0_40px_rgba(208,149,255,0.06)] no-border bg-neutral-900/40">
<div className="mb-8">
<h1 className="text-3xl font-bold tracking-tighter text-white uppercase font-['Space_Grotesk']">Vocal Noir</h1>
<p className="text-neutral-500 font-['Space_Grotesk'] tracking-tight text-xs mt-1">The Sonic Gallery</p>
</div>
<div className="flex flex-col gap-y-4">
<Link  className="flex items-center gap-x-4 text-neutral-500 hover:text-neutral-200 hover:bg-white/5 transition-colors duration-300 p-2 rounded-lg group"  to="/home" >
<span className="material-symbols-outlined">home</span>
<span className="font-['Space_Grotesk'] tracking-tight">Home</span>
</Link>
<Link  className="flex items-center gap-x-4 text-neutral-500 hover:text-neutral-200 hover:bg-white/5 transition-colors duration-300 p-2 rounded-lg group"  to="/search" >
<span className="material-symbols-outlined">search</span>
<span className="font-['Space_Grotesk'] tracking-tight">Search</span>
</Link>
<Link  className="flex items-center gap-x-4 text-neutral-500 hover:text-neutral-200 hover:bg-white/5 transition-colors duration-300 p-2 rounded-lg group"  to="/liked-songs" >
<span className="material-symbols-outlined">library_music</span>
<span className="font-['Space_Grotesk'] tracking-tight">Library</span>
</Link>
<Link  className="flex items-center gap-x-4 text-neutral-500 hover:text-neutral-200 hover:bg-white/5 transition-colors duration-300 p-2 rounded-lg group"  to="/liked-songs" >
<span className="material-symbols-outlined">favorite</span>
<span className="font-['Space_Grotesk'] tracking-tight">Liked Songs</span>
</Link>
<Link  className="flex items-center gap-x-4 text-neutral-500 hover:text-neutral-200 hover:bg-white/5 transition-colors duration-300 p-2 rounded-lg group"  to="/home" >
<span className="material-symbols-outlined">play_circle</span>
<span className="font-['Space_Grotesk'] tracking-tight">Now Playing</span>
</Link>
<Link  className="flex items-center gap-x-4 text-white font-bold scale-105 transition-transform bg-white/5 p-2 rounded-lg group"  to="/home" >
<span className="material-symbols-outlined">queue_music</span>
<span className="font-['Space_Grotesk'] tracking-tight">Queue</span>
</Link>
</div>
<div className="mt-auto flex items-center gap-x-3 p-4 bg-surface-container-low rounded-xl">
<img className="w-10 h-10 rounded-full object-cover border border-primary/20" data-alt="User Profile Avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvZLB-2GqaL5EEYhwvxFptrPMemoD3ggA-rtQntNBvhlsS_6RteoVVVbt3m-Mn1o2Mf1gKaT6oh11TolMPLB9v-sMRNOTJ7imyA5hzBmB9Ji6Ps2Z0i5w4TWRy7VHO6Yo8TEH737qBflMF1ekudU03G-Tv1ZEflkfpQ6SJm4RotlOBqJrYet8INzF3aYitOwZjQ26WOhXr_nxs67j-1qdOk2dwUobxjxWPXj6BOhg6NGMjy1aoTubIc07MAjtrv4d352YFEGftXzI"/>
<div>
<p className="text-white text-sm font-bold">User Profile</p>
<p className="text-neutral-500 text-xs">Premium Member</p>
</div>
</div>
</nav>

<header className="fixed top-0 right-0 w-[calc(100%-18rem)] z-40 flex justify-between items-center h-20 px-12 bg-transparent no-border">
<div className="flex items-center">
<span className="material-symbols-outlined text-white mr-4 cursor-pointer hover:opacity-80 transition-opacity">arrow_back</span>
<h2 className="text-2xl font-black text-white font-['Space_Grotesk'] px-4">Queue</h2>
</div>
<div className="flex items-center gap-x-6">
<div className="relative group">
<input className="bg-surface-container-high border-none rounded-full py-2 px-6 w-64 text-sm focus:ring-1 focus:ring-primary transition-all text-on-surface" placeholder="Search in queue..." type="text"/>
<span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 text-sm">search</span>
</div>
<div className="flex gap-x-4">
<span className="material-symbols-outlined text-white cursor-pointer hover:opacity-80 transition-opacity">notifications</span>
<span className="material-symbols-outlined text-white cursor-pointer hover:opacity-80 transition-opacity">settings</span>
</div>
</div>
</header>

<main className="ml-72 pt-28 pb-32 px-12 min-h-screen relative overflow-hidden">

<div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full -mr-48 -mt-48 pointer-events-none"></div>
<div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full -ml-24 -mb-24 pointer-events-none"></div>
<div className="max-w-5xl mx-auto relative z-10">

<section className="mb-16">
<div className="flex items-baseline gap-x-4 mb-6">
<span className="bg-primary/20 text-primary px-3 py-1 rounded text-[0.6875rem] font-bold uppercase tracking-widest font-body">Current</span>
<h3 className="text-neutral-500 font-headline uppercase tracking-tighter text-sm font-semibold">Now Playing</h3>
</div>
{currentTrack && (
<div className="group relative flex flex-col md:flex-row items-end gap-10 p-8 rounded-2xl bg-surface-container-low/40 border border-white/5 backdrop-blur-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
<div className="relative shrink-0">
<div className="absolute inset-0 bg-primary/30 blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-700"></div>
<img className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-xl shadow-2xl relative z-10" alt={currentTrack.title} src={currentTrack.coverUrl || currentTrack.cover}/>
<div className="absolute -bottom-4 -right-4 w-20 h-20 bg-primary flex items-center justify-center rounded-full z-20 shadow-xl group-active:scale-95 transition-transform cursor-pointer">
<span className="material-symbols-outlined text-on-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>pause</span>
</div>
</div>
<div className="flex-grow pb-4">
<span className="text-secondary font-headline font-bold text-lg mb-2 block tracking-tight">NOW PLAYING</span>
<h1 className="text-6xl md:text-8xl font-headline font-black text-white mb-4 tracking-tighter leading-none">{currentTrack.title}</h1>
<div className="flex items-center gap-x-4 text-neutral-400 font-headline text-2xl">
<span className="text-white font-medium hover:text-primary transition-colors cursor-pointer">{currentTrack.artist}</span>
<span className="w-1.5 h-1.5 rounded-full bg-neutral-700"></span>
<span>{currentTrack.duration || '0:00'}</span>
</div>
</div>
</div>
)}
</section>

<section>
<div className="flex justify-between items-center mb-10">
<div className="flex items-center gap-x-4">
<h3 className="text-4xl font-headline font-bold text-white tracking-tighter">Up Next</h3>
<span className="text-neutral-500 font-body text-sm bg-surface-container-highest px-3 py-1 rounded-full">{queue.length} Tracks</span>
</div>
<button className="text-primary font-headline font-bold text-sm uppercase tracking-widest hover:text-white transition-colors">Clear Queue</button>
</div>
<div className="space-y-3">

{queue.map((track, index) => {
  const isCurrent = currentTrack && track.id === currentTrack.id;
  return (
    <div key={track.id || index} onClick={() => jumpToTrack(index)} className="group flex items-center gap-x-6 p-4 rounded-xl hover:bg-surface-container-highest/60 transition-all duration-300 border border-transparent hover:border-white/5 cursor-pointer">
      <div className="flex items-center gap-x-4 shrink-0">
        <span className="material-symbols-outlined text-neutral-600 cursor-grab active:cursor-grabbing hover:text-neutral-300 transition-colors">drag_indicator</span>
        <div className="relative w-16 h-16 bg-neutral-800 rounded-lg">
          <img className="w-full h-full object-cover rounded-lg" alt={track.title} src={track.coverUrl || track.cover}/>
          
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity rounded-lg ${isCurrent ? 'bg-black/60 opacity-100' : 'bg-black/40 opacity-0 group-hover:opacity-100'}`}>
            {isCurrent ? (
              <span className="material-symbols-outlined text-primary animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>equalizer</span>
            ) : (
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
            )}
          </div>
        </div>
      </div>
      <div className="flex-grow">
        <h4 className={`font-headline font-bold text-xl tracking-tight transition-colors ${isCurrent ? 'text-primary' : 'text-white group-hover:text-primary'}`}>{track.title}</h4>
        <p className="text-neutral-500 font-body text-sm">{track.artist}</p>
      </div>
      <div className="hidden md:block">
        <p className="text-neutral-400 font-body text-sm">{track.album || 'Single'}</p>
      </div>
      <div className="flex items-center gap-x-6 shrink-0">
        <span className={`font-label text-xs uppercase tracking-widest ${isCurrent ? 'text-primary' : 'text-neutral-500'}`}>{track.duration || '3:00'}</span>
        <div className="flex items-center gap-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="material-symbols-outlined text-neutral-500 hover:text-primary cursor-pointer transition-colors">favorite</span>
          <span className="material-symbols-outlined text-neutral-500 hover:text-white cursor-pointer transition-colors">more_horiz</span>
        </div>
      </div>
    </div>
  );
})}

</div>
</section>
</div>
</main>



    </div>
  );
}
