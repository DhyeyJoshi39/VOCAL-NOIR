import React from 'react';
import { Link } from 'react-router-dom';
import './PlaylistDetailViewLateNightVibes.css';

export default function PlaylistDetailViewLateNightVibes() {
  return (
    <div className="PlaylistDetailViewLateNightVibes-screen w-full h-full">
      

<aside className="fixed left-0 top-0 h-full w-64 z-50 bg-zinc-900/60 backdrop-blur-3xl flex flex-col h-full py-6 shadow-[20px_0_40px_rgba(208,149,255,0.06)] hidden md:flex">
<div className="text-xl font-black text-white px-6 py-8 font-headline tracking-tighter italic">Vocal Noir</div>
<div className="text-white px-6 mb-4 font-headline text-sm uppercase tracking-widest opacity-50">Sonic Gallery</div>
<nav className="flex flex-col flex-grow">

<Link  className="flex items-center gap-4 text-zinc-500 py-3 px-6 font-headline text-sm uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all translate-x-1 duration-300"  to="/home" >
<span className="material-symbols-outlined" data-icon="home">home</span>
<span>Home</span>
</Link>

<Link  className="flex items-center gap-4 text-purple-300 border-r-4 border-purple-500 bg-white/5 py-3 px-6 font-headline text-sm uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all translate-x-1 duration-300"  to="/home" >
<span className="material-symbols-outlined" data-icon="explore">explore</span>
<span>Explore</span>
</Link>

<Link  className="flex items-center gap-4 text-zinc-500 py-3 px-6 font-headline text-sm uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all translate-x-1 duration-300"  to="/liked-songs" >
<span className="material-symbols-outlined" data-icon="library_music">library_music</span>
<span>Library</span>
</Link>

<Link  className="flex items-center gap-4 text-zinc-500 py-3 px-6 font-headline text-sm uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all translate-x-1 duration-300"  to="/home" >
<span className="material-symbols-outlined" data-icon="add_circle">add_circle</span>
<span>Create</span>
</Link>
<div className="mt-10 px-6">
<button className="w-full py-3 bg-primary text-on-primary-container font-bold rounded-xl text-xs uppercase tracking-widest hover:scale-105 transition-transform">Upgrade to Pro</button>
</div>
<div className="mt-auto border-t border-white/5 pt-6">
<Link  className="flex items-center gap-4 text-zinc-500 py-2 px-6 font-headline text-xs uppercase tracking-widest hover:text-white transition-colors"  to="/liked-songs" >
<span className="material-symbols-outlined" data-icon="favorite">favorite</span>
<span>Liked Songs</span>
</Link>
<Link  className="flex items-center gap-4 text-zinc-500 py-2 px-6 font-headline text-xs uppercase tracking-widest hover:text-white transition-colors"  to="/home" >
<span className="material-symbols-outlined" data-icon="mic">mic</span>
<span>Your Episodes</span>
</Link>
</div>
</nav>
</aside>

<main className="md:ml-64 pb-32 min-h-screen">

<header className="fixed top-0 w-full z-40 bg-transparent backdrop-blur-xl flex justify-between items-center px-8 h-20 w-full max-w-full">
<div className="flex items-center gap-8">
<div className="text-2xl font-bold italic text-white font-headline tracking-tight">Vocal Noir</div>
<div className="hidden md:flex items-center bg-surface-container-high rounded-full px-4 py-2 w-96">
<span className="material-symbols-outlined text-zinc-400 mr-2" data-icon="search">search</span>
<input className="bg-transparent border-none focus:ring-0 text-sm text-zinc-300 w-full" placeholder="Search vibe, artist, song..." type="text"/>
</div>
</div>
<div className="flex items-center gap-6">
<span className="material-symbols-outlined text-zinc-400 hover:text-purple-400 cursor-pointer transition-colors" data-icon="notifications">notifications</span>
<Link to="/settings"><span className="material-symbols-outlined text-zinc-400 hover:text-purple-400 cursor-pointer transition-colors"   data-icon="settings" >settings</span></Link>
<div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-white/10">
<img alt="User profile" className="w-full h-full object-cover" data-alt="Portrait of a modern woman for user profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPF6YFJrK0IeiUBcDY8LkMnjIA08djL_1hFT6bGNC75c0x3mXjAtVkew07x1CcUt4q27Bt4ZFjqz7xpYeQVBepGTrZ7EjqDmNKV7rCMh8HaxnjZl_XNNFFYeFqyqYiYfmkSLwfkiAxfBLCOvEuiwiStYECwPVECm3Cpq0NYQOs4-I4cyr3cS3IC614nPUWTaOWiQqrAqcNAdSqRtu6Hudkc-OA5E0VWK4Z42uJ4CEAvNxgIj558--kix0dGHedVX10BJlLPlTUq7Y"/>
</div>
</div>
</header>

<section className="pt-32 px-8 md:px-12 flex flex-col lg:flex-row gap-10 items-end">

<div className="relative group">
<div className="absolute inset-0 bg-primary/20 blur-3xl rounded-xl -z-10 group-hover:bg-primary/40 transition-all duration-700"></div>
<div className="w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-xl overflow-hidden shadow-2xl">
<img alt="Album Cover" className="w-full h-full object-cover" data-alt="Dark aesthetic neon purple vinyl album art" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7OMaT57Q9vymqwfe91b42G7X8zmvc0u1CgJk62iN15rGKgZzMTbEW1utpKwGFwMwmit4A5-QAy6GaD5qRWHmIRStMZpgm_BohBnx53bOTqlZqti4DrwNkf00Q_n7jr92nba7fGciU5ORf7oqquiMmOfK6gOXkaZSePNMXK4v-YVKkJH7-bhk7JiO3XJSyLEAoAHxqMwSIk8803Y4zNp-NcsoTiAHWlDDWC5XPRwCSyY95K_-U1GPQkho72Ca7pgh0uZ0cL6EqbZg"/>
</div>
</div>

<div className="flex-grow pb-4">
<span className="font-headline text-secondary uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Playlist</span>
<h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-6 leading-none">
                    Vocal Noir:<br/>
<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">Late Night Vibes</span>
</h1>
<div className="flex items-center gap-6 font-body text-zinc-400">
<div className="flex items-center gap-2">
<div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-sm" data-icon="verified" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
</div>
<span className="text-on-surface font-medium">Curated for you</span>
</div>
<span className="w-1 h-1 bg-zinc-700 rounded-full"></span>
<span>18 Songs</span>
<span className="w-1 h-1 bg-zinc-700 rounded-full"></span>
<span>2h 15m</span>
</div>

<div className="flex flex-wrap gap-4 mt-10">
<button className="px-10 py-4 bg-primary text-on-primary-container rounded-full font-headline font-bold text-lg uppercase tracking-wider flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(208,149,255,0.3)]">
<span className="material-symbols-outlined" data-icon="play_arrow" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                        PLAY
                    </button>
<button className="px-10 py-4 border-2 border-zinc-700 text-white rounded-full font-headline font-bold text-lg uppercase tracking-wider flex items-center gap-3 hover:bg-white/5 hover:border-white transition-all">
<span className="material-symbols-outlined" data-icon="shuffle">shuffle</span>
                        SHUFFLE
                    </button>
<button className="w-14 h-14 border border-zinc-700 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:border-white transition-colors">
<span className="material-symbols-outlined" data-icon="favorite">favorite</span>
</button>
<button className="w-14 h-14 border border-zinc-700 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:border-white transition-colors">
<span className="material-symbols-outlined" data-icon="more_horiz">more_horiz</span>
</button>
</div>
</div>
</section>

<section className="mt-20 px-8 md:px-12">

<div className="grid grid-cols-[40px_minmax(200px,2fr)_1fr_1fr_80px] gap-4 px-4 py-3 border-b border-white/5 font-headline text-zinc-500 text-xs uppercase tracking-widest mb-4">
<div className="text-center">#</div>
<div>Track Details</div>
<div className="hidden md:block">Album</div>
<div className="hidden lg:block">Date Added</div>
<div className="text-right"><span className="material-symbols-outlined text-sm" data-icon="schedule">schedule</span></div>
</div>

<div className="flex flex-col gap-1">

<div className="grid grid-cols-[40px_minmax(200px,2fr)_1fr_1fr_80px] gap-4 px-4 py-4 rounded-xl bg-white/5 hover:bg-white/10 group transition-all items-center">
<div className="text-center font-body text-primary font-bold">
<span className="group-hover:hidden">1</span>
<span className="hidden group-hover:inline material-symbols-outlined text-primary" data-icon="play_arrow" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
</div>
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container shadow-lg">
<img alt="Track Art" className="w-full h-full object-cover" data-alt="Album cover with minimalist aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2y_20vittSSHnQzhWe4TgyeTKn86fupmI4Yz6vQN0IwkhHLIOLwOrQiaCOD_xhTwXfS5PQTqUBr13Vr2E4MWw7j7MD44meiLpeBDHRyF1yzJySBYV4Q2oSmTwAhu_qgKcksxEBA8rFFvFOwqURC1bmPpL3wpnCaU562QS2P0q_5W3Me7eWZR22wInjsKYsdg8EL6HOEY-woD8spHujFkd_gAHX3wsFCrxUtrxaRXuzDds8t6HtT08fBBrJl9Dk3SQVUcpR5oHlc0"/>
</div>
<div className="overflow-hidden">
<div className="text-white font-headline font-bold truncate">Midnight City Echoes</div>
<div className="text-zinc-500 text-sm truncate">Vance &amp; The Voyagers</div>
</div>
</div>
<div className="hidden md:block text-zinc-400 text-sm truncate">Neon Soul</div>
<div className="hidden lg:block text-zinc-400 text-sm truncate">Dec 12, 2023</div>
<div className="text-right text-zinc-400 text-sm font-body">4:22</div>
</div>

<div className="grid grid-cols-[40px_minmax(200px,2fr)_1fr_1fr_80px] gap-4 px-4 py-4 rounded-xl hover:bg-white/5 group transition-all items-center">
<div className="text-center font-body text-zinc-500">
<span className="group-hover:hidden text-zinc-600">2</span>
<span className="hidden group-hover:inline material-symbols-outlined text-white" data-icon="play_arrow" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
</div>
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container">
<img alt="Track Art" className="w-full h-full object-cover" data-alt="Moody artist photography" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBouMARjQbxn6RGIIgGsAlLswxK6f44LHibu8P00vFBdYyBv4njfDL8dQdXGX9QKW-hLD_DSpHZ_T-i9f2ApGuhstI2QNwdjdD6GO3SVG_56H3wEtnirvxW2QWh6TtGhaSn7jbV-lshJrc_shExxzyTbE0gHpkBF3-3vdvThF9R5yNbSp3W1yAoFJneW6ZdQIEnyBeW-mtFJgxf7F8kdAPT9Lft45DHGew2zVfpdp1AdSyRASo80K6DZDLXmyN8k9wsDhE2VhJN-pc"/>
</div>
<div className="overflow-hidden">
<div className="text-white font-headline font-bold truncate">Velvet Horizon</div>
<div className="text-zinc-500 text-sm truncate">Luna Gray</div>
</div>
</div>
<div className="hidden md:block text-zinc-400 text-sm truncate">Eclipse EP</div>
<div className="hidden lg:block text-zinc-400 text-sm truncate">Nov 28, 2023</div>
<div className="text-right text-zinc-400 text-sm font-body">3:45</div>
</div>

<div className="grid grid-cols-[40px_minmax(200px,2fr)_1fr_1fr_80px] gap-4 px-4 py-4 rounded-xl hover:bg-white/5 group transition-all items-center">
<div className="text-center font-body text-zinc-500">
<span className="group-hover:hidden text-zinc-600">3</span>
<span className="hidden group-hover:inline material-symbols-outlined text-white" data-icon="play_arrow" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
</div>
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container">
<img alt="Track Art" className="w-full h-full object-cover" data-alt="Microphone in studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhqd-4DqkV_Y_J3rbg7MUk653yVEzcfWZTDVa6LU1LgJdenrcaHgFmZHi-4-HNodyTuRhvnYe8bCA7mmplauSojE6KOfjZhByc0xy07bh-JwVRZfld4FxDiqcXv2o3mH85H1ucOtXUs9xGBs0HS15dhKUoy4P_4ivUKBnLVBCzT3Z98wqGuyniUIUKIo_fWSPbEWFE0tWd9k9cj2L3Lxr2vicvfos45sqValJMbOOOB0pBmO4jWpuXlrng6kFoU7Skl2f74DhvLpc"/>
</div>
<div className="overflow-hidden">
<div className="text-white font-headline font-bold truncate">Concrete Wilderness</div>
<div className="text-zinc-500 text-sm truncate">The Street Poets</div>
</div>
</div>
<div className="hidden md:block text-zinc-400 text-sm truncate">Asphalt Dreams</div>
<div className="hidden lg:block text-zinc-400 text-sm truncate">Oct 15, 2023</div>
<div className="text-right text-zinc-400 text-sm font-body">5:10</div>
</div>

<div className="grid grid-cols-[40px_minmax(200px,2fr)_1fr_1fr_80px] gap-4 px-4 py-4 rounded-xl hover:bg-white/5 group transition-all items-center">
<div className="text-center font-body text-zinc-500">
<span className="group-hover:hidden text-zinc-600">4</span>
<span className="hidden group-hover:inline material-symbols-outlined text-white" data-icon="play_arrow" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
</div>
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container">
<img alt="Track Art" className="w-full h-full object-cover" data-alt="Abstract musical visualizer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLH8g117cI0KyvkJGY-b_x9Y-iSln_cVtGrT8j5Eo3q1EVLJnfn94PhOmfCQhDVRbFXuGLON4l7k0BmxIhoOPNSCECXp8zm3U1W7EVIAb_NLBKC3Fk3HjJW65qkQ2BX7FjEF8lRLSuxIXcie_RPLMDti5Wx18DFsGaYF1Xs3I9cA1O7O-r8h2Pzg-vDTtM8g3OVG2eIA7OkiMTWOkfBw_00agsJNxPggFGjw1hdtBVBVi3xzNw1GNSpuvW_mPB90MqRyevfMgycBY"/>
</div>
<div className="overflow-hidden">
<div className="text-white font-headline font-bold truncate">Subterranean Blues</div>
<div className="text-zinc-500 text-sm truncate">Indigo Ghost</div>
</div>
</div>
<div className="hidden md:block text-zinc-400 text-sm truncate">After Hours</div>
<div className="hidden lg:block text-zinc-400 text-sm truncate">Sep 30, 2023</div>
<div className="text-right text-zinc-400 text-sm font-body">3:18</div>
</div>
</div>
</section>
</main>

<footer className="fixed bottom-0 w-full z-50 h-24 bg-zinc-900/60 backdrop-blur-[30px] flex justify-between items-center px-12 w-full shadow-[0_-10px_40px_rgba(208,149,255,0.06)]">

<div className="flex items-center gap-4 w-1/3">
<div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 relative group">
<img alt="Now Playing" className="w-full h-full object-cover" data-alt="Small album art icon for current song" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyRUaT1TCceLS6wvQHE2mUb-nq-ieuxA53Dd2HKIUq_3AvuPvehn7Ck9-kRjQA3efHTHdiZN-lUD7PJ4CaVvu7R7zewxdtE0qJ6VZu4ouq9pvD95ufFtfI6d0qTfsJAjFwR2Md8TCqoUrq2UsnuUohrwy0TJ-dC7kEcOf930N-bhasx1ZlOce82H4Xo-xb9nNqd3WO7ze2cLRkb8gOnmaMBMJY-K2lLUpljFQZXZlhhVNK8xJSkzKH8eFNle8LAkN3_4DQ1GF4zt4"/>
<div className="absolute inset-0 bg-primary/20 animate-pulse group-hover:hidden"></div>
</div>
<div className="hidden md:block">
<div className="text-white font-headline font-bold text-sm tracking-tight">Midnight City Echoes</div>
<div className="text-zinc-500 text-xs font-body">Vance &amp; The Voyagers</div>
</div>
<span className="material-symbols-outlined text-primary ml-2 text-xl" data-icon="music_note">music_note</span>
</div>

<div className="flex flex-col items-center gap-2 w-1/3">
<div className="flex items-center gap-6">
<span className="material-symbols-outlined text-zinc-400 hover:text-white cursor-pointer" data-icon="shuffle">shuffle</span>
<span className="material-symbols-outlined text-white hover:text-primary cursor-pointer text-3xl" data-icon="skip_previous" style={{ fontVariationSettings: "'FILL' 1" }}>skip_previous</span>
<div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-on-primary-fixed cursor-pointer hover:scale-110 active:scale-90 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]">
<span className="material-symbols-outlined text-4xl" data-icon="play_circle" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
</div>
<span className="material-symbols-outlined text-white hover:text-primary cursor-pointer text-3xl" data-icon="skip_next" style={{ fontVariationSettings: "'FILL' 1" }}>skip_next</span>
<span className="material-symbols-outlined text-zinc-400 hover:text-white cursor-pointer" data-icon="repeat">repeat</span>
</div>
<div className="hidden sm:flex items-center gap-3 w-full max-w-md">
<span className="text-[10px] text-zinc-500 font-body">1:42</span>
<div className="flex-grow h-1 bg-zinc-800 rounded-full overflow-hidden relative">
<div className="absolute top-0 left-0 h-full bg-primary w-1/3 rounded-full"></div>
</div>
<span className="text-[10px] text-zinc-500 font-body">4:22</span>
</div>
</div>

<div className="flex items-center justify-end gap-6 w-1/3">
<span className="material-symbols-outlined text-zinc-400 hover:text-white cursor-pointer hidden md:block" data-icon="lyrics">lyrics</span>
<span className="material-symbols-outlined text-zinc-400 hover:text-white cursor-pointer hidden md:block" data-icon="queue_music">queue_music</span>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-purple-300 scale-110" data-icon="volume_up">volume_up</span>
<div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden relative hidden lg:block">
<div className="absolute top-0 left-0 h-full bg-zinc-400 w-3/4 rounded-full"></div>
</div>
</div>
<span className="material-symbols-outlined text-zinc-400 hover:text-white cursor-pointer" data-icon="fullscreen">fullscreen</span>
</div>
</footer>

    </div>
  );
}
