import React, { useState } from 'react';
import usePlayerStore from '../store/usePlayerStore';
import { Link } from 'react-router-dom';
import './HomeDiscoverFeedVocalNoir.css';

export default function HomeDiscoverFeedVocalNoir() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredTracks, setFilteredTracks] = useState([]);
  const [activeMenuIndex, setActiveMenuIndex] = useState(null);
  const { setTrack, addToQueue, playTrack, fetchInitialData, isBootstrapped, recentTracks, madeForYouTracks } = usePlayerStore();

  React.useEffect(() => {
    if (!isBootstrapped) fetchInitialData();
  }, [isBootstrapped, fetchInitialData]);

  React.useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredTracks([]);
      return;
    }
    const timer = setTimeout(async () => {
      const { searchTracks } = await import('../services/spotifyService.js');
      const results = await searchTracks(searchQuery);
      if (results) setFilteredTracks(results);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <div className="HomeDiscoverFeedVocalNoir-screen w-full h-full" onClick={() => setActiveMenuIndex(null)}>
      

<aside className="fixed left-0 top-0 h-full w-64 hidden lg:flex flex-col border-r border-white/5 bg-neutral-900/60 backdrop-blur-xl z-50 shadow-[0_0_40px_rgba(208,149,255,0.06)] p-6 gap-8">
<div className="flex items-center gap-3">
<span className="text-2xl font-bold tracking-tighter text-white uppercase font-headline">Vocal Noir</span>
</div>
<nav className="flex flex-col gap-2">
<Link  className="flex items-center gap-4 p-3 text-purple-400 font-bold bg-neutral-800/50 rounded-lg transition-all duration-300 font-headline tracking-tight"  to="/settings" >
<span className="material-symbols-outlined" data-icon="home" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
<span>Home</span>
</Link>
<Link  className="flex items-center gap-4 p-3 text-neutral-400 hover:text-white hover:bg-white/5 transition-all duration-300 font-headline tracking-tight"  to="/search" >
<span className="material-symbols-outlined" data-icon="explore">explore</span>
<span>Discover</span>
</Link>
<Link  className="flex items-center gap-4 p-3 text-neutral-400 hover:text-white hover:bg-white/5 transition-all duration-300 font-headline tracking-tight"  to="/liked-songs" >
<span className="material-symbols-outlined" data-icon="library_music">library_music</span>
<span>Library</span>
</Link>
<Link  className="flex items-center gap-4 p-3 text-neutral-400 hover:text-white hover:bg-white/5 transition-all duration-300 font-headline tracking-tight"  to="/home" >
<span className="material-symbols-outlined" data-icon="add_circle">add_circle</span>
<span>Create</span>
</Link>
<Link  className="flex items-center gap-4 p-3 text-neutral-400 hover:text-white hover:bg-white/5 transition-all duration-300 font-headline tracking-tight"  to="/profile" >
<span className="material-symbols-outlined" data-icon="person">person</span>
<span>Artists</span>
</Link>
</nav>
<div className="mt-auto pt-6 border-t border-white/5">
<button className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary-container font-bold rounded-xl active:scale-95 transition-transform font-headline uppercase tracking-widest text-sm">
                Upgrade to Noir
            </button>
</div>
</aside>

<header className="fixed top-0 right-0 w-full lg:w-[calc(100%-16rem)] z-40 bg-neutral-950/40 backdrop-blur-md flex justify-between items-center px-8 h-20 font-headline font-medium">
<div className="flex-1 max-w-xl">
<div className="relative group">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-purple-400 transition-colors" data-icon="search">search</span>
<input className="w-full bg-surface-container-high border-none rounded-full py-3 pl-12 pr-4 text-on-surface focus:ring-2 focus:ring-purple-500/50 placeholder-neutral-500 transition-all" placeholder="Search artists, songs, albums" type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
</div>
</div>
<div className="flex items-center gap-6 ml-8">
<button className="text-neutral-400 hover:text-purple-300 transition-colors">
<span className="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<button className="text-neutral-400 hover:text-purple-300 transition-colors">
<Link to="/settings"><span className="material-symbols-outlined"   data-icon="settings" >settings</span></Link>
</button>
<div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
<img alt="User Profile" className="w-full h-full object-cover" data-alt="User high fashion profile portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAurtXX74k0Okpxt1aVRmqus3t2chxq6wtBdFYJuJp_K_uv-4NPLQ1U3QmOfDR0eehhGSiJ0FNJtuHZ8rfNoUUZnduirE0Cr0ltDrFjaWRQXQGwCN90oXJEPAGV8rCl2TW7m-j_sV77-aMrA_p8sapMbI-_Wucfz56-d-tJe4UnnyIBqOYMGsN9iyakt8u7tjDPGdiax_tlrSGcv-Ucq1PY8hwEFR_ZKcJJgJlR_r7g7xhEZEl1z3BT8tNvQE3JIoJEWMQ6LhuWaHo"/>
</div>
</div>
</header>

<main className="lg:ml-64 pt-24 pb-32 px-8 min-h-screen">
{searchQuery.trim() !== '' ? (
  <section className="mb-20">
    <h2 className="text-4xl font-headline font-bold text-white tracking-tighter uppercase mb-8 flex items-center gap-4">
      Search Results <span className="text-primary text-xl">({filteredTracks.length})</span>
    </h2>
    <div className="flex flex-col gap-4">
      {filteredTracks.map((track, i) => (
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
      ))}
      {filteredTracks.length === 0 && (
         <div className="text-center py-20 text-neutral-500 font-headline text-2xl">No results found for "{searchQuery}"</div>
      )}
    </div>
  </section>
) : (
  <>
    

<section className="relative h-[500px] w-full rounded-3xl overflow-hidden mb-16 shadow-[0_20px_50px_rgba(208,149,255,0.1)]">
<img className="absolute inset-0 w-full h-full object-cover grayscale contrast-125" data-alt="Cinematic stage lighting on focused musician" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCT5XfRB1CUDswOzlIHlnwGhEpEciHXhjosSVhQe9WqT7gojJBlLnxUOMirct96JGfbDcsXr77OzYB2eLDRomQENDzK3rs-ORw7_TeLr7TCaNC2exV0xgcZTffpmFte05a2Afm4Xb-QYrT1Rb3CSNP6sSIfMj32lhbNu4c27gxfq_Myb1lFrFfxz4MxOXUSKtRyayLmEKt9BAacTNMcIESJkotkUfq-L3bPwz0jjZH74_mRzFhrLRjpgBolXek0G5HTnHnJHMfTqDs"/>
<div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
<div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent"></div>
<div className="relative h-full flex flex-col justify-end p-12 gap-4">
<div className="flex items-center gap-3 mb-2">
<span className="px-3 py-1 bg-secondary text-on-secondary text-[10px] font-black uppercase tracking-widest rounded-full">New Release</span>
<span className="text-primary font-headline text-sm font-bold tracking-tight">Curated for you</span>
</div>
<h1 className="text-7xl lg:text-9xl font-headline font-black tracking-tighter text-white uppercase leading-[0.85] select-none">
                    Vocal <br/> <span className="text-transparent border-t-2 border-primary/40 [-webkit-text-stroke:1px_white]">Noir</span>
</h1>
<p className="max-w-md text-neutral-300 font-body text-lg leading-relaxed mt-4">
                    Experience the dark side of contemporary jazz and soulful electronica. Handpicked for your late-night sessions.
                </p>
<div className="flex items-center gap-6 mt-6">
<button className="px-10 py-4 bg-white text-black font-black font-headline uppercase tracking-tighter rounded-full hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
<span className="material-symbols-outlined" data-icon="play_arrow" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                        Listen Now
                    </button>
<button className="w-14 h-14 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-all">
<span className="material-symbols-outlined" data-icon="add">add</span>
</button>
</div>
</div>
</section>

<section className="mb-20">
<div className="flex justify-between items-end mb-8">
<div>
<h2 className="text-4xl font-headline font-bold text-white tracking-tighter uppercase">Recently Played</h2>
<div className="h-1 w-12 bg-primary mt-2"></div>
</div>
<button className="text-primary font-headline text-sm uppercase tracking-widest font-bold hover:underline">View All</button>
</div>
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
{recentTracks.map((track, i) => (
  <div key={i} onClick={() => setTrack(track)} className="group relative aspect-square bg-surface-container-low rounded-xl overflow-hidden cursor-pointer">
    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" alt={track.title} src={track.cover || 'https://via.placeholder.com/300'}/>
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
    <div className="absolute bottom-4 left-4 right-4">
      <p className="text-white font-headline font-bold text-lg leading-tight truncate">{track.title}</p>
      <p className="text-neutral-400 text-xs font-label uppercase tracking-widest mt-1 truncate">{track.artist}</p>
    </div>
    <button className="absolute right-4 bottom-4 w-12 h-12 bg-primary text-on-primary-container rounded-full flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-xl">
      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
    </button>
  </div>
))}
</div>
</section>

<section className="mb-20">
<h2 className="text-4xl font-headline font-bold text-white tracking-tighter uppercase mb-8">Made For You</h2>
<div className="flex gap-8 overflow-x-auto pb-6 -mx-2 px-2 scrollbar-hide">
{madeForYouTracks.map((track, i) => (
  <div key={i} onClick={() => setTrack(track)} className="min-w-[280px] group cursor-pointer">
    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-surface-container">
      <img className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-500 hover:grayscale-0 hover:brightness-100" alt={track.title} src={track.cover || 'https://via.placeholder.com/300'}/>
      <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
        <span className="text-primary font-black text-4xl font-headline italic tracking-tighter opacity-80">0{i+1}</span>
        <div>
          <h3 className="text-white font-headline font-black text-3xl uppercase leading-none truncate">{track.title}</h3>
          <div className="h-1.5 w-full bg-primary mt-2"></div>
        </div>
      </div>
    </div>
    <p className="text-on-surface font-headline font-medium text-lg truncate">{track.title}</p>
    <p className="text-neutral-500 text-sm font-label truncate">{track.artist}</p>
  </div>
))}
</div>
</section>

<section className="mb-20">
<div className="flex items-center gap-4 mb-8">
<h2 className="text-4xl font-headline font-bold text-white tracking-tighter uppercase">Because you listen to Karan Aujla</h2>
<span className="flex-1 h-[1px] bg-white/10"></span>
</div>
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">

<div className="text-center group cursor-pointer">
<div className="relative aspect-square rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-primary transition-all p-1">
<img className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all" data-alt="Studio portrait of male artist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6j3RfRGddlUiDYOh2V01Y5pDldDofqDXdv5HudQVnqhrJEamO95QFCyhLgR0bGzp0d3_cXcQqXAfvwA2QdhUPAX-wiaBau_ynCcNNSbsmSSJswKKWBvbdxCZ1owqqYfzCBE61xIneaZqwR5UWdZxS2HPJTo9Np6fsBE9SmPj6tjv2tKKrthg5dSJXeCC4XWnAwR33_b4MIQHGSgKfJTQdHBL4FE0EOpcxwRihOdL-Jg2hiIqC3_VaEYflg0D9-NUy4vWznQmVjB4"/>
</div>
<p className="text-white font-headline font-bold truncate">Sidhu Moose Wala</p>
<p className="text-neutral-500 text-[10px] font-label uppercase tracking-widest mt-1">Global Icon</p>
</div>
<div className="text-center group cursor-pointer">
<div className="relative aspect-square rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-primary transition-all p-1">
<img className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all" data-alt="Professional artist press photo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBh04zPOqoTLZtjt5vY_b1Dex36HrZu16kfMbT09KOpLtx4R2wLQtG1a24sH87ii2mfUAgNQhmI8j5bFHsH6-KrpeItEtVUD3eZKWhm5TgrWMTG18yMCpzo1fQbVPhGGNmqFwUND7WJhAPV_ChkwdliqL6sP3ErW3_kcZb-Z4YygQjmQjJ4tCG6jJt5ZWwyaqMAKPT9alDJZqww8VWXrQLSK_KJ0u4ZKf9IkuWWz4eI_h_K_JiYonyPqN8NBa_33Y-sYdDuZuQVbyg"/>
</div>
<p className="text-white font-headline font-bold truncate">AP Dhillon</p>
<p className="text-neutral-500 text-[10px] font-label uppercase tracking-widest mt-1">Brown Munde</p>
</div>
<div className="text-center group cursor-pointer">
<div className="relative aspect-square rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-primary transition-all p-1">
<img className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all" data-alt="Music producer portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWjUvPJLVAO2mHZ1FbGdTquh1_73_fSuTEeumRh51fbvqZ4Pp_QmYY8Kw-8eUtveyBS92w69-9rFpvqqoDYpQ2hM4U-Rs4PT-GRqtywTQi2fo0gZPEGgU1f4fqXOMrfKxO19c2HdjSm4N8XQMaFLfvyVHD4yn9upAQJ1aJFElEqzij7PjpvBSwTJYT5B7nROEgy2srqVYqMBHL9wYA2MVsmZ7pggDoZSiC9lyfZ9geqcDIUcyVuXDC1__RbX8XRN6-_-KL44vgQIc"/>
</div>
<p className="text-white font-headline font-bold truncate">Diljit Dosanjh</p>
<p className="text-neutral-500 text-[10px] font-label uppercase tracking-widest mt-1">G.O.A.T</p>
</div>
<div className="text-center group cursor-pointer">
<div className="relative aspect-square rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-primary transition-all p-1">
<img className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all" data-alt="Musician profile headshot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDG0HP4O8IzjdnnDxFi4QsYugI8Dw25AWGGoQk3W8NsdAkD-4EgnExzbBx2CEDB5fRo0eWbfmEjs8E5CKV99PD7I-lE7yBPpBIi2aF4sD6yhVaFzsCb2uNdEzg4pPOKeJkZtseq6rqTP7FAF6UJoA5xW9cNi_oxFSGUcSixP_WQ46gCJJNQI6roRC3YWdWPKVm6GYA4EwSKrrhcwihNrMcKnxtVrzt0H7f0z7VR00D1BG8yxu_KDqUzhptih4o1kwMNrzhreMBNe58"/>
</div>
<p className="text-white font-headline font-bold truncate">Shubh</p>
<p className="text-neutral-500 text-[10px] font-label uppercase tracking-widest mt-1">Cheques</p>
</div>
<div className="text-center group cursor-pointer">
<div className="relative aspect-square rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-primary transition-all p-1">
<img className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all" data-alt="Fashionable artist photo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzbkmlFkK1ga3ntw6vYhiTL-2fjIYsqWGHIMq-hFomsE-pqY36kpAKpmJjiI3lKCHUnzUMp8_kPq-qW4BUNaHLsswlJu6lKZARZCgOBivPIKrR4RfVabX6xPrCGGUiJk_Nwyl7Ks_GibW0YbApuy2GYti3k5oGbR9-0hBFit2Jr4cmhoJlBYetLdC1FHtZX9lS2wJs3aCbE7M59giJ3vE2clnGlk9TwuwdAPeGIep-KM-OJpQmF3qPKsrdzqVxSeUGHZWj57fU3dE"/>
</div>
<p className="text-white font-headline font-bold truncate">Gurinder Gill</p>
<p className="text-neutral-500 text-[10px] font-label uppercase tracking-widest mt-1">Majhail</p>
</div>
<div className="text-center group cursor-pointer">
<div className="relative aspect-square rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-primary transition-all p-1">
<img className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all" data-alt="Pop star editorial portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqKyB_c9dgS5yxQVa6nZrCSf27D6Z_g48WhRBqXn_9Yrs6DvJbL03tyw18qno6wB2vESjQ85te5--ibU3JawWdX4nlefSalhVtSj2L7MHEd6i_lukVGZbkRn5-VPMc-NPWeiL5jeT9-rCf7_wjgMkuDQOyd7p6iLH_MJygrmb0_wWKfmdNJsHsvLmrL57TsEbSS1tHRXdLftsvcTWJR3oOxePBHpK3fZ37LFwX3qeLedLRX32HVtYM5Zgsj2IcLkOFyZgQrrJpq-4"/>
</div>
<p className="text-white font-headline font-bold truncate">Intense</p>
<p className="text-neutral-500 text-[10px] font-label uppercase tracking-widest mt-1">Producer</p>
</div>
</div>
</section>

  </>
)}
</main>



<nav className="lg:hidden fixed bottom-0 left-0 w-full z-50 h-24 bg-neutral-900/80 backdrop-blur-[30px] border-t border-white/5 flex justify-around items-center px-6">
<Link  className="flex flex-col items-center justify-center text-purple-400 drop-shadow-[0_0_8px_rgba(208,149,255,0.4)]"  to="/settings" >
<span className="material-symbols-outlined" data-icon="home" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
<span className="font-['Inter'] text-[10px] uppercase tracking-widest mt-1">Home</span>
</Link>
<Link  className="flex flex-col items-center justify-center text-neutral-500 hover:text-white transition-all"  to="/search" >
<span className="material-symbols-outlined" data-icon="search">search</span>
<span className="font-['Inter'] text-[10px] uppercase tracking-widest mt-1">Search</span>
</Link>
<Link  className="flex flex-col items-center justify-center text-neutral-500 hover:text-white transition-all"  to="/liked-songs" >
<span className="material-symbols-outlined" data-icon="subscriptions">subscriptions</span>
<span className="font-['Inter'] text-[10px] uppercase tracking-widest mt-1">Library</span>
</Link>
<Link  className="flex flex-col items-center justify-center text-neutral-500 hover:text-white transition-all"  to="/home" >
<span className="material-symbols-outlined" data-icon="music_note">music_note</span>
<span className="font-['Inter'] text-[10px] uppercase tracking-widest mt-1">Noir</span>
</Link>
</nav>

    </div>
  );
}
