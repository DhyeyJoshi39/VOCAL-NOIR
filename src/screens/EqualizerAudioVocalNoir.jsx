import React from 'react';
import { Link } from 'react-router-dom';
import './EqualizerAudioVocalNoir.css';

export default function EqualizerAudioVocalNoir() {
  return (
    <div className="EqualizerAudioVocalNoir-screen w-full h-full">
      

<header className="bg-[#0e0e0e]/80 backdrop-blur-xl fixed top-0 w-full z-50 flex justify-between items-center px-8 h-20 w-full no-border bg-gradient-to-b from-[#0e0e0e] to-transparent shadow-[0_20px_40px_rgba(208,149,255,0.06)]">
<div className="flex items-center gap-8">
<span className="text-3xl font-black text-[#d095ff] uppercase italic font-['Space_Grotesk'] tracking-tighter">Vocal Noir</span>
<div className="hidden md:flex gap-6 text-white/60 font-medium">
<Link  className="hover:text-[#00f4fe] transition-colors duration-300"  to="/home" >Home</Link>
<Link  className="hover:text-[#00f4fe] transition-colors duration-300"  to="/liked-songs" >Library</Link>
<Link  className="text-[#d095ff] scale-95 active:opacity-80 transition-transform"  to="/settings" >Settings</Link>
</div>
</div>
<div className="flex items-center gap-4">
<button className="material-symbols-outlined text-white/60 hover:text-[#00f4fe] transition-colors">notifications</button>
<button className="material-symbols-outlined text-white/60 hover:text-[#00f4fe] transition-colors">account_circle</button>
</div>
</header>

<aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 z-40 bg-[#0e0e0e]/60 backdrop-blur-3xl flex-col py-8 px-4 gap-6 pt-24 tonal layering surface-container-low shadow-2xl shadow-purple-900/10">
<div className="px-4">
<h2 className="font-['Space_Grotesk'] text-xl font-bold text-white mb-1">Vocal Noir</h2>
<p className="text-xs text-white/40 uppercase tracking-widest">The Sonic Gallery</p>
</div>
<nav className="flex flex-col gap-1">
<Link  className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/40 hover:text-white/80 hover:bg-white/10 transition-all hover:translate-x-1 duration-200"  to="/home" >
<span className="material-symbols-outlined">home</span>
<span className="font-['Inter'] font-medium text-sm">Home</span>
</Link>
<Link  className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/40 hover:text-white/80 hover:bg-white/10 transition-all hover:translate-x-1 duration-200"  to="/liked-songs" >
<span className="material-symbols-outlined">library_music</span>
<span className="font-['Inter'] font-medium text-sm">Library</span>
</Link>
<Link  className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/40 hover:text-white/80 hover:bg-white/10 transition-all hover:translate-x-1 duration-200"  to="/home" >
<span className="material-symbols-outlined">explore</span>
<span className="font-['Inter'] font-medium text-sm">Explore</span>
</Link>
<Link  className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#d095ff] font-bold border-r-2 border-[#d095ff] bg-white/5 transition-all hover:translate-x-1 duration-200"  to="/settings" >
<span className="material-symbols-outlined">settings</span>
<span className="font-['Inter'] font-medium text-sm">Settings</span>
</Link>
</nav>
<div className="mt-auto px-4">
<button className="w-full py-3 bg-gradient-to-r from-primary to-primary-container text-on-primary-container font-bold rounded-xl shadow-lg shadow-primary/20 scale-95 active:scale-90 transition-transform">
                Create Playlist
            </button>
</div>
</aside>

<main className="pt-32 pb-32 px-6 lg:ml-64 lg:mr-72 max-w-6xl mx-auto">

<header className="mb-12 relative">
<div className="absolute -top-20 -left-10 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>
<h1 className="font-headline text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-none text-white/90">
                Audio<br/><span className="text-primary">Sculpt</span>
</h1>
<div className="mt-4 flex items-center gap-4">
<span className="px-3 py-1 bg-surface-container-high rounded-md text-[10px] font-bold uppercase tracking-widest text-secondary border border-secondary/20">Studio Grade</span>
<span className="text-on-surface-variant text-sm font-medium">Advanced Frequency Modulation</span>
</div>
</header>

<div className="grid grid-cols-1 md:grid-cols-12 gap-6">

<section className="md:col-span-12 lg:col-span-8 bg-surface-container-low rounded-[2rem] p-8 border border-white/5 relative overflow-hidden">
<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
<div>
<h3 className="font-headline text-2xl font-bold text-white">10-Band Equalizer</h3>
<p className="text-on-surface-variant text-sm">Manual frequency attenuation</p>
</div>

<div className="relative group">
<button className="flex items-center gap-3 bg-surface-container-high px-6 py-3 rounded-xl border border-white/10 hover:border-primary/50 transition-all text-sm font-bold">
                            Preset: <span className="text-primary uppercase">Electronic</span>
<span className="material-symbols-outlined text-primary">expand_more</span>
</button>

<div className="hidden absolute top-full left-0 mt-2 w-full bg-surface-container-highest rounded-xl border border-white/10 shadow-2xl p-2 z-10">
<div className="p-2 hover:bg-white/5 rounded-lg cursor-pointer">Jazz</div>
<div className="p-2 hover:bg-white/5 rounded-lg cursor-pointer">Bass Boost</div>
<div className="p-2 hover:bg-white/5 rounded-lg cursor-pointer">Flat</div>
</div>
</div>
</div>

<div className="flex justify-between items-end h-[300px] gap-2 md:gap-4 relative px-4">

<div className="absolute inset-x-0 top-0 h-full flex flex-col justify-between pointer-events-none opacity-10 px-4">
<div className="w-full h-[1px] bg-white">+12dB</div>
<div className="w-full h-[1px] bg-white">+6dB</div>
<div className="w-full h-[1px] bg-white border-t border-dashed">0dB</div>
<div className="w-full h-[1px] bg-white">-6dB</div>
<div className="w-full h-[1px] bg-white">-12dB</div>
</div>

<div className="flex flex-col items-center gap-4 z-10 flex-1">
<input className="custom-range slider-vertical" max="12" min="-12"  type="range" value="4"/>
<span className="text-[10px] font-bold text-white/40 font-mono">32Hz</span>
</div>
<div className="flex flex-col items-center gap-4 z-10 flex-1">
<input className="custom-range slider-vertical" max="12" min="-12"  type="range" value="8"/>
<span className="text-[10px] font-bold text-white/40 font-mono">64Hz</span>
</div>
<div className="flex flex-col items-center gap-4 z-10 flex-1">
<input className="custom-range slider-vertical" max="12" min="-12"  type="range" value="6"/>
<span className="text-[10px] font-bold text-white/40 font-mono">125Hz</span>
</div>
<div className="flex flex-col items-center gap-4 z-10 flex-1">
<input className="custom-range slider-vertical" max="12" min="-12"  type="range" value="2"/>
<span className="text-[10px] font-bold text-white/40 font-mono">250Hz</span>
</div>
<div className="flex flex-col items-center gap-4 z-10 flex-1">
<input className="custom-range slider-vertical" max="12" min="-12"  type="range" value="-2"/>
<span className="text-[10px] font-bold text-white/40 font-mono">500Hz</span>
</div>
<div className="flex flex-col items-center gap-4 z-10 flex-1">
<input className="custom-range slider-vertical" max="12" min="-12"  type="range" value="-4"/>
<span className="text-[10px] font-bold text-white/40 font-mono">1kHz</span>
</div>
<div className="flex flex-col items-center gap-4 z-10 flex-1">
<input className="custom-range slider-vertical" max="12" min="-12"  type="range" value="2"/>
<span className="text-[10px] font-bold text-white/40 font-mono">2kHz</span>
</div>
<div className="flex flex-col items-center gap-4 z-10 flex-1">
<input className="custom-range slider-vertical" max="12" min="-12"  type="range" value="5"/>
<span className="text-[10px] font-bold text-white/40 font-mono">4kHz</span>
</div>
<div className="flex flex-col items-center gap-4 z-10 flex-1">
<input className="custom-range slider-vertical" max="12" min="-12"  type="range" value="9"/>
<span className="text-[10px] font-bold text-white/40 font-mono">8kHz</span>
</div>
<div className="flex flex-col items-center gap-4 z-10 flex-1">
<input className="custom-range slider-vertical" max="12" min="-12"  type="range" value="7"/>
<span className="text-[10px] font-bold text-white/40 font-mono">16kHz</span>
</div>
</div>
</section>

<div className="md:col-span-12 lg:col-span-4 flex flex-col gap-6">

<div className="bg-surface-container-high rounded-[2rem] p-8 border border-white/5 relative overflow-hidden group">
<div className="absolute -right-4 -top-4 w-32 h-32 bg-secondary/10 blur-[40px] rounded-full group-hover:bg-secondary/20 transition-all"></div>
<div className="flex justify-between items-start mb-6">
<div className="p-3 bg-secondary/10 rounded-2xl">
<span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>surround_sound</span>
</div>
<div className="relative inline-flex items-center cursor-pointer">
<input checked="" className="sr-only peer" type="checkbox"/>
<div className="w-14 h-7 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-secondary shadow-lg shadow-secondary/20"></div>
</div>
</div>
<h4 className="font-headline text-xl font-bold text-white mb-2">Dolby Atmos</h4>
<p className="text-sm text-on-surface-variant leading-relaxed">Immersive spatial audio for supported tracks and hardware.</p>
</div>

<div className="bg-surface-container-high rounded-[2rem] p-8 border border-white/5 relative overflow-hidden group">
<div className="absolute -right-4 -top-4 w-32 h-32 bg-tertiary/10 blur-[40px] rounded-full group-hover:bg-tertiary/20 transition-all"></div>
<div className="flex justify-between items-start mb-6">
<div className="p-3 bg-tertiary/10 rounded-2xl">
<span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>equalizer</span>
</div>
<div className="relative inline-flex items-center cursor-pointer">
<input className="sr-only peer" type="checkbox"/>
<div className="w-14 h-7 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-tertiary shadow-lg shadow-tertiary/20"></div>
</div>
</div>
<h4 className="font-headline text-xl font-bold text-white mb-2">Normalize Volume</h4>
<p className="text-sm text-on-surface-variant leading-relaxed">Keeps all tracks at a consistent playback level.</p>
</div>

<div className="bg-primary/5 border border-primary/10 rounded-[2rem] p-6">
<div className="flex items-center gap-3 mb-4">
<span className="material-symbols-outlined text-primary">info</span>
<span className="text-xs font-bold uppercase tracking-tighter text-primary">Technical Note</span>
</div>
<p className="text-xs text-on-surface-variant leading-relaxed">Manual adjustments can affect dynamic range. We recommend using a high-quality DAC for the best experience at high frequency gains.</p>
</div>
</div>
</div>

<section className="mt-12 bg-surface-container-low rounded-[2rem] p-8 border border-white/5 relative overflow-hidden h-48 flex items-end gap-[2px]">
<div className="absolute top-8 left-8">
<h3 className="font-headline text-xl font-bold text-white/50">Output Visualizer</h3>
</div>

<div className="flex-1 bg-primary/20 rounded-t-sm h-[20%]"></div>
<div className="flex-1 bg-primary/30 rounded-t-sm h-[40%]"></div>
<div className="flex-1 bg-primary/40 rounded-t-sm h-[60%]"></div>
<div className="flex-1 bg-primary/60 rounded-t-sm h-[85%]"></div>
<div className="flex-1 bg-secondary/80 rounded-t-sm h-[70%]"></div>
<div className="flex-1 bg-secondary/90 rounded-t-sm h-[50%] shadow-[0_0_20px_rgba(0,244,254,0.4)]"></div>
<div className="flex-1 bg-primary/80 rounded-t-sm h-[95%] shadow-[0_0_20px_rgba(208,149,255,0.4)]"></div>
<div className="flex-1 bg-primary/60 rounded-t-sm h-[60%]"></div>
<div className="flex-1 bg-primary/40 rounded-t-sm h-[30%]"></div>
<div className="flex-1 bg-primary/20 rounded-t-sm h-[15%]"></div>
<div className="flex-1 bg-primary/30 rounded-t-sm h-[40%]"></div>
<div className="flex-1 bg-primary/50 rounded-t-sm h-[75%]"></div>
<div className="flex-1 bg-secondary/70 rounded-t-sm h-[90%]"></div>
<div className="flex-1 bg-primary/60 rounded-t-sm h-[45%]"></div>
<div className="flex-1 bg-primary/20 rounded-t-sm h-[10%]"></div>
</section>
</main>

<aside className="hidden xl:flex fixed right-0 top-0 h-full w-72 z-40 bg-[#0e0e0e]/40 backdrop-blur-md flex-col border-l border-white/5 p-6 pt-24 flat">
<div className="mb-8">
<h2 className="font-['Inter'] text-xs uppercase tracking-widest text-[#00f4fe] mb-1">Social</h2>
<p className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Community Activity</p>
</div>
<div className="flex flex-col gap-6">
<div className="flex items-center gap-4 opacity-100 hover:opacity-80 transition-opacity cursor-pointer">
<div className="relative">
<img alt="User" className="w-10 h-10 rounded-full bg-surface-container-high" data-alt="User avatar icon placeholder" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcLI6o971OLyon0HdNBW_g23iJMl5zsk-B2JDlRhC0zSiRxzgzVPF1mfcckj--wnWw518uEuIq7MRdHvqEr0sa607D4RQEph6BlJl1DbvafKmuaV1tXJaNxoxw8qTn5qTRTB6eN9i7TjFOK85n5ZO0JzXEaWVLmfMV7G4ppOWrK67I_kmkcgeijCLkMCKI-bRERyLcgChxTQdAGTcl520fDtJ0YDv14EStea6J3k2amGj0UyU48IGKfxBoeBgpTib_f2uMzAPq1LA"/>
<span className="absolute bottom-0 right-0 w-3 h-3 bg-secondary rounded-full border-2 border-background"></span>
</div>
<div>
<p className="text-xs font-bold text-white">Alex Rivera</p>
<p className="text-[10px] text-[#00f4fe]">Live: Neon Dreams</p>
</div>
</div>
<div className="flex items-center gap-4 opacity-100 hover:opacity-80 transition-opacity cursor-pointer">
<div className="relative">
<img alt="User" className="w-10 h-10 rounded-full bg-surface-container-high" data-alt="User avatar icon placeholder" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwYSm5lEkAraFeMFaUEWuaLQ4u4qgoJRueQMLxmxhliE349CISahxzNvRCC0bGPj_EXy-ifOOHH0tlGjTZ7lbqE9D02JzMOCxEuzos7XVbzOGBAebEpVf2ACpsFea_HfLJ_GdIgTxSd1FE3Zjs50sFT-j69d5V-yP-SbmuQfVW6ER1MZNEe4u5nGIwx35FZYax0AYk3B9WU3OPjRdmogNuhqKdz9X0CbFNjSUfobiDgukJQ1176ZrabZ5a6KQa3GbnTnO7eNWe8A8"/>
<span className="absolute bottom-0 right-0 w-3 h-3 bg-white/20 rounded-full border-2 border-background"></span>
</div>
<div>
<p className="text-xs font-bold text-white">Sarah Chen</p>
<p className="text-[10px] text-white/30">Offline • 2h ago</p>
</div>
</div>
<div className="mt-8">
<h3 className="font-['Inter'] text-[10px] uppercase tracking-widest text-white/30 mb-4">Trending Presets</h3>
<div className="flex flex-col gap-3">
<div className="flex items-center justify-between text-[11px] font-medium text-white/60 p-3 bg-white/5 rounded-lg border border-white/5">
<span>Lofi Morning</span>
<span className="material-symbols-outlined text-xs">trending_up</span>
</div>
<div className="flex items-center justify-between text-[11px] font-medium text-white/60 p-3 bg-white/5 rounded-lg border border-white/5">
<span>Midnight Club</span>
<span className="material-symbols-outlined text-xs">trending_up</span>
</div>
</div>
</div>
</div>
</aside>

<footer className="fixed bottom-0 w-full h-24 z-50 bg-[#0e0e0e]/70 backdrop-blur-[30px] no-line bg-surface-container-high shadow-[0_-10px_40px_rgba(208,149,255,0.1)] flex justify-between items-center px-8 md:px-12 w-full">

<div className="flex items-center gap-4 w-1/3">
<div className="w-14 h-14 bg-surface-container-highest rounded-lg relative overflow-hidden group">
<img alt="Album Art" className="w-full h-full object-cover" data-alt="Album art of an electronic music record" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlvOfCSS-AdF_3Yu-n_6gzFS6qXJj_nLh1VMJ-bJq8uHheg37DM9kUlwIIMNWhd8ks2wnufKFzWRaQVUyb2t3HfwWfxwLH-JLuYX-dqOMWQaxeyZaCT3VEy92FVsm2hqWhvr0yIZvTH09yDLIZ-IPuFA3oWDzDcqfrmQ5EN1e_x2c4vi3_nB6LFdak6YCeAQMzwRtkcsecdrQhXbhQi_mTu9s0q4O16bdSUZIEdlb87v_Rv58IF2LHil1EPK0DS3bjDSXqH006tJ4"/>
<div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
<span className="material-symbols-outlined text-white">expand_less</span>
</div>
</div>
<div className="hidden sm:block">
<h5 className="text-sm font-bold text-white truncate">Starlight Sequence</h5>
<p className="text-[10px] text-white/50 uppercase tracking-widest">Digital Ghost</p>
</div>
</div>

<div className="flex flex-col items-center gap-2 flex-1">
<div className="flex items-center gap-8">
<button className="material-symbols-outlined text-white/50 hover:text-white transition-all">shuffle</button>
<button className="material-symbols-outlined text-white/80 hover:text-white transition-all text-3xl">skip_previous</button>
<button className="material-symbols-outlined text-[#d095ff] scale-125 hover:scale-135 transition-all text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</button>
<button className="material-symbols-outlined text-white/80 hover:text-white transition-all text-3xl">skip_next</button>
<button className="material-symbols-outlined text-white/50 hover:text-white transition-all">repeat</button>
</div>
<div className="w-full max-w-md flex items-center gap-3">
<span className="text-[9px] font-mono text-white/40">1:24</span>
<div className="flex-1 h-1 bg-white/10 rounded-full relative">
<div className="absolute top-0 left-0 w-1/3 h-full bg-primary rounded-full shadow-[0_0_10px_rgba(208,149,255,0.5)]"></div>
</div>
<span className="text-[9px] font-mono text-white/40">3:45</span>
</div>
</div>

<div className="flex items-center justify-end gap-6 w-1/3">
<button className="material-symbols-outlined text-white/50 hover:text-[#00f4fe] transition-all">devices</button>
<div className="hidden md:flex items-center gap-2">
<span className="material-symbols-outlined text-white/50 text-xl">volume_up</span>
<div className="w-24 h-1 bg-white/10 rounded-full">
<div className="w-3/4 h-full bg-white/60 rounded-full"></div>
</div>
</div>
<button className="material-symbols-outlined text-white/50 hover:text-[#ff6b98] transition-all">favorite</button>
</div>
</footer>

    </div>
  );
}
