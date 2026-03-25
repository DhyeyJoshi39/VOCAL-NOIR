import React from 'react';
import { Link } from 'react-router-dom';
import './NowPlayingSidhuMooseWalaGramophoneEdition.css';

export default function NowPlayingSidhuMooseWalaGramophoneEdition() {
  return (
    <div className="NowPlayingSidhuMooseWalaGramophoneEdition-screen w-full h-full">
      

<div className="fixed inset-0 z-0 pointer-events-none">
<div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary/20 blur-[150px] rounded-full"></div>
<div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-tertiary/10 blur-[150px] rounded-full"></div>
<div className="absolute inset-0 bg-background/60"></div>
</div>

<aside className="h-screen w-72 fixed left-0 top-0 flex flex-col p-8 gap-y-6 bg-neutral-900/60 backdrop-blur-3xl z-50 font-['Space_Grotesk'] tracking-tight shadow-[0_0_40px_rgba(208,149,255,0.06)] border-r border-white/5">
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

<div className="relative group flex items-center justify-center">

<div className="absolute w-[450px] h-[450px] bg-primary/10 blur-[100px] rounded-full opacity-60"></div>

<div className="relative w-[420px] h-[420px] animate-spin-slow rounded-full shadow-2xl border-4 border-white/5 vinyl-texture flex items-center justify-center">

<div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/10 via-transparent to-white/5 opacity-40"></div>

<div className="w-[160px] h-[160px] rounded-full overflow-hidden border-4 border-black/80 shadow-lg relative z-10">
<img className="w-full h-full object-cover" data-alt="Sidhu Moose Wala - 295 Album Cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYq8ZMxNzptpR04EFq79-w8IGvMbhueX9Z_w6pGOrpzkyLtIvLMp_DxqnDS08SHp0EEl4VlRF1Lh9Qnx_vVAQhg-oYhH0REkqvaBPbztHBrE_fBDmJZTes-eHZO_8BzkSS1ybEqARtE_emDxyS4FtB0_Nr-jC_BjDzXnvz6cKYAUjWBgoFACQSvM_S45TReKkp3pUSfRr9m6ivLNVFvpSt2ul8vRTXOVNEBrrcWAPOyHVS-44fM-78saK27v0I27Dqgq3WTQq-7R8"/>

<div className="absolute inset-0 m-auto w-4 h-4 bg-black rounded-full shadow-inner border border-white/20"></div>
</div>
</div>

<div className="absolute -top-10 -right-4 w-48 h-64 pointer-events-none transform rotate-[15deg]">
<div className="absolute top-0 right-0 w-3 h-32 bg-neutral-400/80 rounded-full origin-top"></div>
<div className="absolute top-32 right-[-6px] w-6 h-12 bg-neutral-300/90 rounded-sm border border-black/20"></div>
</div>
</div>

<div className="flex flex-col justify-center text-left space-y-8">
<div className="space-y-2">
<span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-[0.6875rem] font-bold tracking-[0.2em] uppercase mb-4 border border-primary/20">Currently Exhibiting</span>
<h1 className="font-headline text-7xl md:text-8xl font-black tracking-tighter text-white leading-tight">295</h1>
<p className="font-headline text-2xl md:text-3xl text-primary font-medium opacity-90">Sidhu Moose Wala</p>
</div>

<div className="glass-panel p-6 rounded-xl border border-white/5 space-y-3 max-w-md">
<p className="text-on-surface/40 text-lg italic leading-relaxed font-light">Dass putt tera kivein...</p>
<p className="text-on-surface text-2xl font-bold leading-relaxed tracking-tight">Mainu das putt tera kivein ae savera?</p>
<p className="text-on-surface/40 text-lg italic leading-relaxed font-light">Jadon dhal javega...</p>
</div>

<div className="space-y-4 pt-4">
<div className="relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
<div className="absolute left-0 top-0 h-full w-[42%] bg-gradient-to-r from-primary to-secondary shadow-[0_0_15px_rgba(208,149,255,0.5)]"></div>
</div>
<div className="flex justify-between font-label text-[0.6875rem] tracking-widest text-neutral-500 font-bold uppercase">
<span>1:48</span>
<span>4:30</span>
</div>
</div>

<div className="flex items-center gap-x-10">
<button className="text-white hover:text-primary transition-colors active:scale-90">
<span className="material-symbols-outlined text-3xl" data-icon="shuffle">shuffle</span>
</button>
<button className="text-white hover:text-primary transition-colors active:scale-90">
<span className="material-symbols-outlined text-4xl" data-icon="skip_previous">skip_previous</span>
</button>
<button className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-on-primary hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_0_30px_rgba(208,149,255,0.4)]">
<span className="material-symbols-outlined text-5xl font-variation-settings-fill" data-icon="pause" style={{ fontVariationSettings: "'FILL' 1" }}>pause</span>
</button>
<button className="text-white hover:text-primary transition-colors active:scale-90">
<span className="material-symbols-outlined text-4xl" data-icon="skip_next">skip_next</span>
</button>
<button className="text-primary hover:text-primary-container transition-colors active:scale-90">
<span className="material-symbols-outlined text-3xl" data-icon="repeat">repeat</span>
</button>
</div>
</div>
</div>
</main>



    </div>
  );
}
