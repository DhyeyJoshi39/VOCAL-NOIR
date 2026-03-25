import React from 'react';
import { Link } from 'react-router-dom';
import './SettingsVocalNoir.css';

export default function SettingsVocalNoir() {
  return (
    <div className="SettingsVocalNoir-screen w-full h-full">
      
<nav className="fixed top-0 w-full z-50 bg-[#0e0e0e]/60 backdrop-blur-xl flex justify-between items-center px-8 py-4 w-full">
<div className="text-2xl font-black text-[#d095ff] tracking-tighter uppercase font-headline">Sonic Gallery</div>
<div className="flex items-center gap-6">
<span className="material-symbols-outlined text-white/70 hover:text-white transition-colors duration-300 cursor-pointer">search</span>
<span className="material-symbols-outlined text-[#d095ff] transition-colors duration-300 cursor-pointer">settings</span>
<div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden">
<img className="w-full h-full object-cover" data-alt="User profile avatar portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqUBI9Me758YRIs5YCFzXytZImHPPhDVUYq55U-Nl9HNksukSEwC0mS0o0Y_lN3lr6TuHvgMIubN0SBcHrLhv8MbJiPcbnP3UNKWZRez7bIp2Dqa0Xu2O4IInupGnmFCDt8DKGI4cD7XXDyDLeVr_yMsekb3MpaL_tIZMCoEoKE1WZ38YKVJYS5UULxuAkoH31u-x4LnYQEa2F8LF3KjiSqPoAQm1WMgEQoBVxchXO0oBpvQkbEvJSdgMOFpk61FAQkD19B2bOHyE"/>
</div>
</div>
</nav>
<aside className="fixed left-0 top-0 h-full w-64 z-40 bg-[#0e0e0e]/80 backdrop-blur-[40px] shadow-[40px_0_60px_-15px_rgba(208,149,255,0.06)] flex flex-col pt-24 pb-8 hidden md:flex">
<div className="px-6 mb-10">
<h3 className="font-headline font-bold text-[#d095ff] text-xs uppercase tracking-[0.2em] mb-1">Premium Member</h3>
<p className="text-white/40 text-[10px] uppercase tracking-widest">Hi-Fi Active</p>
</div>
<nav className="flex flex-col gap-1">
<Link  className="text-white/50 flex items-center gap-4 py-3 px-6 font-headline text-sm uppercase tracking-widest hover:bg-white/5 hover:text-white transition-all duration-300"  to="/home" >
<span className="material-symbols-outlined">home</span> Home
            </Link>
<Link  className="text-white/50 flex items-center gap-4 py-3 px-6 font-headline text-sm uppercase tracking-widest hover:bg-white/5 hover:text-white transition-all duration-300"  to="/home" >
<span className="material-symbols-outlined">explore</span> Browse
            </Link>
<Link  className="text-white/50 flex items-center gap-4 py-3 px-6 font-headline text-sm uppercase tracking-widest hover:bg-white/5 hover:text-white transition-all duration-300"  to="/liked-songs" >
<span className="material-symbols-outlined">library_music</span> Library
            </Link>
<Link  className="text-white/50 flex items-center gap-4 py-3 px-6 font-headline text-sm uppercase tracking-widest hover:bg-white/5 hover:text-white transition-all duration-300"  to="/home" >
<span className="material-symbols-outlined">auto_awesome</span> Made For You
            </Link>
<Link  className="text-[#d095ff] font-bold flex items-center gap-4 bg-[#d095ff]/10 rounded-r-full py-3 px-6 font-headline text-sm uppercase tracking-widest translate-x-1 duration-300"  to="/settings" >
<span className="material-symbols-outlined">settings</span> Settings
            </Link>
</nav>
</aside>
<main className="md:ml-64 pt-28 pb-32 px-6 md:px-12 max-w-5xl">
<header className="mb-12">
<h1 className="font-headline font-black text-6xl md:text-8xl tracking-tighter mb-2 italic">SETTINGS</h1>
<div className="h-1 w-24 bg-primary"></div>
</header>
<section className="space-y-16">
<div className="glass-card rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
<div className="flex items-center gap-6">
<div className="relative group">
<div className="absolute -inset-1 bg-primary/20 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
<img className="relative w-24 h-24 rounded-full object-cover border-2 border-primary/30" data-alt="Alex Rivera profile picture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxX16V2ApzddTgSLqDAGje5bTX_0UwHSfTqmVwLVl1sEQH1ZKvl0pzuC3799-RXVb13prSjaE9FqQ_XVp41MbCgCLOU_w9VLqHDulx9C_OwMpYtuB7LnWSMHyCBXmF33H4AeOPmKgrYWt_tlKfHzSRGTGNLffu0VD-yYaS4KeOP_qZyaVZJjSNjxc2qjNMnEdYqBm_my4hyT-J2rIS5iYoAAS_B5vf8C-JSEmaB-52NAZdLFgNdbdxp4gWd5aXeXrZBg57nw7pv2U"/>
</div>
<div>
<h2 className="font-headline text-3xl font-bold tracking-tight">Alex Rivera</h2>
<div className="flex items-center gap-2 mt-1">
<span className="bg-primary/20 text-primary px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-primary/30">Premium Member</span>
<span className="text-white/40 text-xs tracking-tight">rivera.a@vocalnoir.com</span>
</div>
</div>
</div>
<button className="bg-white/5 hover:bg-error/20 hover:text-error text-white/70 px-8 py-3 rounded-full font-headline font-bold text-sm uppercase tracking-widest transition-all duration-300 border border-white/10 group">
<span className="flex items-center gap-2">
                        Log Out <span className="material-symbols-outlined text-sm">logout</span>
</span>
</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="space-y-6">
<h3 className="font-headline text-xl font-black tracking-widest uppercase flex items-center gap-3">
<span className="w-8 h-[2px] bg-secondary"></span> Audio Quality
                    </h3>
<div className="glass-card rounded-xl p-6 space-y-4">
<label className="flex items-center justify-between p-4 rounded-lg bg-primary/10 border border-primary/20 cursor-pointer transition-all duration-300">
<div>
<p className="font-bold text-primary tracking-tight">Master</p>
<p className="text-[10px] text-primary/60 uppercase tracking-widest">24-bit / 48kHz Lossless</p>
</div>
<div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
<div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
</div>
</label>
<label className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-transparent cursor-pointer transition-all duration-300">
<div>
<p className="font-bold text-white tracking-tight">High</p>
<p className="text-[10px] text-white/40 uppercase tracking-widest">320kbps AAC</p>
</div>
<div className="w-5 h-5 rounded-full border-2 border-white/20"></div>
</label>
<label className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-transparent cursor-pointer transition-all duration-300">
<div>
<p className="font-bold text-white tracking-tight">Normal</p>
<p className="text-[10px] text-white/40 uppercase tracking-widest">160kbps AAC</p>
</div>
<div className="w-5 h-5 rounded-full border-2 border-white/20"></div>
</label>
<label className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-transparent cursor-pointer transition-all duration-300">
<div>
<p className="font-bold text-white tracking-tight">Data Saver</p>
<p className="text-[10px] text-white/40 uppercase tracking-widest">96kbps HE-AAC</p>
</div>
<div className="w-5 h-5 rounded-full border-2 border-white/20"></div>
</label>
</div>
</div>
<div className="space-y-6">
<h3 className="font-headline text-xl font-black tracking-widest uppercase flex items-center gap-3">
<span className="w-8 h-[2px] bg-tertiary"></span> Playback
                    </h3>
<div className="glass-card rounded-xl p-6 space-y-6">
<div className="flex items-center justify-between group">
<div>
<p className="font-bold tracking-tight">Gapless Playback</p>
<p className="text-xs text-white/40">Smooth transition between tracks</p>
</div>
<div className="w-12 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
<div className="absolute right-1 w-4 h-4 bg-on-primary rounded-full"></div>
</div>
</div>
<div className="flex items-center justify-between group">
<div>
<p className="font-bold tracking-tight">Crossfade</p>
<p className="text-xs text-white/40">12s fade between songs</p>
</div>
<div className="w-12 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
<div className="absolute right-1 w-4 h-4 bg-on-primary rounded-full"></div>
</div>
</div>
<div className="flex items-center justify-between group">
<div>
<p className="font-bold tracking-tight">Autoplay</p>
<p className="text-xs text-white/40">Keep the music going</p>
</div>
<div className="w-12 h-6 bg-white/10 rounded-full relative p-1 cursor-pointer">
<div className="absolute left-1 w-4 h-4 bg-white/40 rounded-full"></div>
</div>
</div>
</div>
<h3 className="font-headline text-xl font-black tracking-widest uppercase flex items-center gap-3 pt-4">
<span className="w-8 h-[2px] bg-secondary"></span> Display
                    </h3>
<div className="glass-card rounded-xl p-6 space-y-6">
<div className="flex items-center justify-between group">
<div>
<p className="font-bold tracking-tight">Show Lyrics on Idle</p>
<p className="text-xs text-white/40">Display lyrics when inactive</p>
</div>
<div className="w-12 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
<div className="absolute right-1 w-4 h-4 bg-on-primary rounded-full"></div>
</div>
</div>
<div className="space-y-2">
<p className="font-bold tracking-tight">Language</p>
<div className="relative">
<select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm appearance-none focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer">
<option className="bg-surface">English (US)</option>
<option className="bg-surface">Spanish</option>
<option className="bg-surface">French</option>
<option className="bg-surface">Japanese</option>
</select>
<span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">expand_more</span>
</div>
</div>
</div>
</div>
</div>
</section>
</main>
<footer className="fixed bottom-0 w-full h-24 z-50 bg-[#0e0e0e]/60 backdrop-blur-[30px] px-8 flex items-center justify-between">
<div className="flex items-center gap-4 w-1/3">
<div className="w-14 h-14 rounded-lg overflow-hidden shadow-[0_0_20px_rgba(208,149,255,0.2)]">
<img className="w-full h-full object-cover" data-alt="Cyberpunk dark electronic album cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVOPepA8kby3uI91ljaVh8CctngY6KhWivJgM6rgB3eZAAnjcedYQi-Gy0-xAfRlxfYIHCJ1bZUrG8upzq2MlpWe8p2NJUTMPvKfzOAcgdhpKVlISdUnvlk-SkXVc7e3_3jd9MDvpTThe7R7ocRIX9mlNheCJ8qxCMqP99hJ2VjKsrpbAcyTrnNJgznTU0rsSH7Gr8r3Yc3ypVa4zIxfHlOWGHrcVJ03lBdkMcCkp015NAEk0rCmxMoUOCXj3P6sD9jHbjNrcV5NE"/>
</div>
<div>
<h4 className="font-headline font-bold text-sm tracking-tight leading-none mb-1">Neon Drift</h4>
<p className="text-[10px] text-white/50 uppercase tracking-[0.1em]">Alex Rivera • Nightshade</p>
</div>
<span className="material-symbols-outlined text-primary text-xl ml-2" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
</div>
<div className="flex flex-col items-center gap-2 w-1/3">
<div className="flex items-center gap-8">
<span className="material-symbols-outlined text-white/40 hover:text-white cursor-pointer transition-colors">shuffle</span>
<span className="material-symbols-outlined text-white/70 hover:text-white cursor-pointer text-2xl transition-colors">skip_previous</span>
<div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary hover:scale-105 transition-transform cursor-pointer">
<span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>pause</span>
</div>
<span className="material-symbols-outlined text-white/70 hover:text-white cursor-pointer text-2xl transition-colors">skip_next</span>
<span className="material-symbols-outlined text-white/40 hover:text-white cursor-pointer transition-colors">repeat</span>
</div>
<div className="w-full flex items-center gap-3">
<span className="text-[10px] font-mono text-white/40">2:14</span>
<div className="flex-1 h-1 bg-white/10 rounded-full relative overflow-hidden">
<div className="absolute left-0 top-0 h-full w-[45%] bg-primary shadow-[0_0_10px_#d095ff]"></div>
</div>
<span className="text-[10px] font-mono text-white/40">4:52</span>
</div>
</div>
<div className="flex items-center justify-end gap-6 w-1/3">
<span className="material-symbols-outlined text-white/40 hover:text-white cursor-pointer">lyrics</span>
<span className="material-symbols-outlined text-white/40 hover:text-white cursor-pointer">queue_music</span>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-white/40">volume_up</span>
<div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
<div className="h-full w-[70%] bg-white/60"></div>
</div>
</div>
<span className="material-symbols-outlined text-white/40 hover:text-white cursor-pointer">open_in_full</span>
</div>
</footer>
<nav className="fixed bottom-0 w-full z-50 bg-[#0e0e0e]/60 backdrop-blur-xl flex justify-around items-center py-4 md:hidden">
<span className="material-symbols-outlined text-white/70">home</span>
<span className="material-symbols-outlined text-white/70">explore</span>
<span className="material-symbols-outlined text-white/70">library_music</span>
<span className="material-symbols-outlined text-[#d095ff]">settings</span>
</nav>

    </div>
  );
}
