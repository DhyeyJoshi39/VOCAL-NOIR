import React from 'react';
import { Link } from 'react-router-dom';
import './UserProfileAlexRivera.css';

export default function UserProfileAlexRivera() {
  return (
    <div className="UserProfileAlexRivera-screen w-full h-full">
      

<aside className="fixed left-0 top-0 h-full w-64 border-r border-white/10 bg-[#0e0e0e]/60 backdrop-blur-xl flex flex-col p-6 z-50 shadow-[0_0_50px_-12px_rgba(208,149,255,0.1)] font-['Space_Grotesk'] tracking-tight">
<div className="mb-10">
<h1 className="text-2xl font-bold tracking-tighter text-[#d095ff] uppercase">Vocal Noir</h1>
<p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mt-1">Premium Audio</p>
</div>
<nav className="flex-1 space-y-2">
<Link  className="flex items-center gap-4 p-3 text-white/60 hover:text-white transition-colors hover:bg-white/10 transition-all duration-300 rounded-lg"  to="/home" >
<span className="material-symbols-outlined">home</span>
<span>Home</span>
</Link>
<Link  className="flex items-center gap-4 p-3 text-white/60 hover:text-white transition-colors hover:bg-white/10 transition-all duration-300 rounded-lg"  to="/search" >
<span className="material-symbols-outlined">explore</span>
<span>Discovery</span>
</Link>
<Link  className="flex items-center gap-4 p-3 text-white/60 hover:text-white transition-colors hover:bg-white/10 transition-all duration-300 rounded-lg"  to="/liked-songs" >
<span className="material-symbols-outlined">library_music</span>
<span>Library</span>
</Link>
<Link  className="flex items-center gap-4 p-3 text-white/60 hover:text-white transition-colors hover:bg-white/10 transition-all duration-300 rounded-lg"  to="/profile" >
<span className="material-symbols-outlined">person</span>
<span>Artists</span>
</Link>
<Link  className="flex items-center gap-4 p-3 text-white/60 hover:text-white transition-colors hover:bg-white/10 transition-all duration-300 rounded-lg"  to="/home" >
<span className="material-symbols-outlined">queue_music</span>
<span>Playlists</span>
</Link>
</nav>
<div className="mt-auto">
<div className="p-4 bg-primary/10 rounded-xl border border-primary/20 scale-95 active:scale-90 transition-transform cursor-pointer">
<p className="text-xs font-bold text-primary mb-2 uppercase tracking-widest">Upgrade to Pro</p>
<p className="text-[10px] text-white/60 leading-tight">Unlock lossless audio and exclusive vinyl masters.</p>
</div>
</div>
</aside>

<header className="fixed top-0 right-0 w-[calc(100%-16rem)] h-20 flex justify-between items-center px-8 z-40 bg-transparent font-['Space_Grotesk'] font-medium">
<div className="flex items-center gap-4">
<span className="text-white/40 text-sm">Profile / Alex Rivera</span>
</div>
<div className="flex items-center gap-6">
<div className="relative group">
<span className="material-symbols-outlined text-white/70 hover:text-[#00f4fe] cursor-pointer transition-colors">notifications</span>
</div>
<div className="flex items-center gap-4 bg-white/5 pl-4 pr-2 py-1.5 rounded-full border border-white/5">
<span className="text-xs text-white/70">Share</span>
<span className="material-symbols-outlined text-white/70 hover:text-[#00f4fe] cursor-pointer transition-colors" style={{ fontSize: '20px' }}>share</span>
<div className="w-8 h-8 rounded-full overflow-hidden border border-primary/50">
<img className="w-full h-full object-cover" data-alt="Close up portrait of Alex Rivera" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWQAKNcIQEgSaN5KXzaTRZyhNtC9P-IL9VX1AuH_xu1tLDbZAY3Cg4lzH975wf7QChiH0S-bnJ78Wc_7-YYp9NswnoaV9ad-6z8zoQNqHFUMiYvEEWuXxRcLcxRBrn8OQcNLU6LXjIGQHA8AGQg_rkCdc8_-L-25OcDyWs1wKdVb7GK5hypA0UG-mnvnAk7JmZxi4xNiyHTKgwst-WnNDGPgdy3BrvQfV6_Ex9d7yKiEHpUwY62zbrCFJ-gpcR2oIgU9efj_EZ7cE"/>
</div>
<span className="material-symbols-outlined text-white/70 hover:text-[#00f4fe] cursor-pointer transition-colors">settings</span>
</div>
</div>
</header>

<main className="ml-64 pt-20 pb-32 min-h-screen px-12">

<section className="mt-12 flex flex-col md:flex-row items-end gap-10">
<div className="relative group">
<div className="absolute -inset-1 bg-gradient-to-tr from-primary to-secondary rounded-full blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
<div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-surface shadow-2xl">
<img className="w-full h-full object-cover" data-alt="Large circular high-resolution profile avatar of Alex Rivera" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-vtTr8Hk5jNxAwphapW1oggZ_ZHdxluLRKB6_ZkYD_JgENRsgL-9lUoASrXC_kuTvXAn0MIGXcLlrQHUd8xicgFbnMY30_72YWqJKDctRuiE4W-3HBwvrZu7Exc4-W9XYZVV-19IS2aB4JnJwPj85pFy-5a4b9cnXb2sAeFemYcdSmX_R-Hcg37qYS-mrh0JwLtYdImjk2FOvlz9TKBNGcq5hDhuxjSea0gTHZWYDhUq8UoDd1sY7BbJh49BTeqtcq_UdkiZY_pE"/>
</div>
</div>
<div className="flex flex-col mb-4">
<div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 border border-primary/30 rounded-full mb-4 w-fit">
<span className="material-symbols-outlined text-[14px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
<span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Premium Member</span>
</div>
<h2 className="font-headline text-7xl md:text-9xl font-bold tracking-tighter leading-[0.8] text-white">
          ALEX <br/> RIVERA
        </h2>
</div>
</section>

<section className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="glass-card p-8 rounded-2xl border border-white/5 flex flex-col justify-between h-48 group hover:border-primary/30 transition-all duration-500">
<span className="material-symbols-outlined text-primary/50 group-hover:text-primary transition-colors">equalizer</span>
<div>
<p className="text-4xl font-headline font-bold text-white tracking-tight">4,280</p>
<p className="text-xs uppercase tracking-widest text-white/40 mt-1">Mins played this month</p>
</div>
</div>
<div className="glass-card p-8 rounded-2xl border border-white/5 flex flex-col justify-between h-48 group hover:border-secondary/30 transition-all duration-500">
<span className="material-symbols-outlined text-secondary/50 group-hover:text-secondary transition-colors">electric_bolt</span>
<div>
<p className="text-4xl font-headline font-bold text-white tracking-tight">Synthwave</p>
<p className="text-xs uppercase tracking-widest text-white/40 mt-1">Top Genre</p>
</div>
</div>
<div className="glass-card p-8 rounded-2xl border border-white/5 flex flex-col justify-between h-48 group hover:border-tertiary/30 transition-all duration-500">
<span className="material-symbols-outlined text-tertiary/50 group-hover:text-tertiary transition-colors">explore</span>
<div>
<p className="text-4xl font-headline font-bold text-white tracking-tight">82</p>
<p className="text-xs uppercase tracking-widest text-white/40 mt-1">New Artists Discovered</p>
</div>
</div>
</section>

<section className="mt-24">
<div className="flex justify-between items-end mb-8">
<h3 className="font-headline text-3xl font-bold tracking-tight">Recent Favorites</h3>
<Link  className="text-xs uppercase tracking-widest text-primary font-bold hover:underline"  to="/home" >View All</Link>
</div>
<div className="flex flex-wrap gap-8">
<div className="flex flex-col items-center gap-3 group cursor-pointer">
<div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition-all p-1">
<img className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all" data-alt="Kavinsky artist portrait silhouette" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCw9RDniPwsLXb6RJB-JLjs7nM9sgDoz_UAqsPYtyXAX4BJ3m4zfekVb7vfnHfhk37ceWZ-bIt47hsBz3tL_RHg060mHgpCNMV4FQtG0LhZRKFTVKia_raW8pHMFdjeKqmhCHTlKemlJt9uQE8kmDIgd9Si1_AZmXVkusAZjsg79U3Y1hQewTQ1OX3bz7W1ZCcgiKcgcRXPEZdRhkhqg446vRHfEgz848QsJm96wc6ILyTxSZQ7RDAb3jknqy4LWN8lGhnH9zyTbaw"/>
</div>
<span className="text-xs font-bold uppercase tracking-wider text-white/60 group-hover:text-white">Kavinsky</span>
</div>
<div className="flex flex-col items-center gap-3 group cursor-pointer">
<div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-secondary transition-all p-1">
<img className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all" data-alt="Daft Punk helmets artistic shot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOHJA5Zq8iVTwC5R3DrVmDqhBGAx6LHTTW7C3e80oJE1pY68i-okMPgt_Hsm3HfhCaB8Kib17LEOGegkVYYcdekm1LalIPcSbrPxBctMGXulkQIkgj14BCQqXLKFR8gZ8dCCW8RW2C1cwvhZD0Gjgn5g_UQNjcVRaTxI64lDbIE-_InwbRaaVu4kqBfjAULJeE6PtvVb9KQaSqo6yZbvKXGRw8dcWqu5rfYWjZZVJWC98mb8agB2MvJCwA9AhMNWfZ1gOUftiu_oU"/>
</div>
<span className="text-xs font-bold uppercase tracking-wider text-white/60 group-hover:text-white">Daft Punk</span>
</div>
<div className="flex flex-col items-center gap-3 group cursor-pointer">
<div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-tertiary transition-all p-1">
<img className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all" data-alt="M83 band aesthetic background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgKF0msvCDnKxBl8L0ckBDPQPAMlYDED0ErE4iKFBVHBHnNKIoawWABCH-9NnLD90uq3UL__JTnAfhlapIueovgZHAze5h_MaaqwQAk5fxalmenxcL5bcfB41x4czZbAf6-KDAiR0XGArfxekJvvkfRu6-jcuqFOhtJAIelVMryipBIwHemxFNXbJzNOAUlDPAN0h3uBjeiwr8R2BwBImqsYyFAxkz-6X4L3Tbl0_ZnyeH7CcUPahwKPFWDlyUjEQZNhJK-738VO0"/>
</div>
<span className="text-xs font-bold uppercase tracking-wider text-white/60 group-hover:text-white">M83</span>
</div>
<div className="flex flex-col items-center gap-3 group cursor-pointer">
<div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition-all p-1">
<img className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all" data-alt="Nightcall artist neon aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4akhawXUivh34r6hNm0kErnBj7TtOWWwt6aP8AQlvENjLCQSZyT-K_00T7RfNuZC0fvg_9rhPXsRbIFIdu_hQ7kQ4jdx24t8QB8Kq37cLCnkDCW8M0eAHUcrzgXXSVYvEYi2O8Oywx5kr7LohglN9OqunEPGt_KbwYUNQp25vCKFEOnwLHj7tMJov8KyxsOK32noUjoWqHVibYPZDWE3c_t75vFOT3KhG78djSuWuofXMLwRzVGbc4Nzt5lym7n10uSm43H9f_00"/>
</div>
<span className="text-xs font-bold uppercase tracking-wider text-white/60 group-hover:text-white">Nightcall</span>
</div>
</div>
</section>

<section className="mt-24 mb-12">
<div className="flex justify-between items-end mb-8">
<h3 className="font-headline text-3xl font-bold tracking-tight">Curated Playlists</h3>
<div className="flex gap-2">
<button className="p-2 glass-card rounded-full hover:bg-white/10 transition-colors">
<span className="material-symbols-outlined">chevron_left</span>
</button>
<button className="p-2 glass-card rounded-full hover:bg-white/10 transition-colors text-primary">
<span className="material-symbols-outlined">chevron_right</span>
</button>
</div>
</div>
<div className="grid grid-cols-2 md:grid-cols-4 gap-8">

<div className="group cursor-pointer">
<div className="aspect-square relative overflow-hidden rounded-xl bg-surface-container mb-4">
<img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Abstract neon city lights representing Midnight Run playlist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtDVRJkAkwTeDJvnoGtrB6sbuoHwy9FVnjj8zt1kt6CCf8SComN_6MpKB7aQt8NpZeHrFNxurevDjx-FyweSjswQyByQl7KgSTc7PelkA1uedyEhf0sCqxqLWmOsNyuqui3XzJilbwwYhR0JQhh22nRYQ2gv4f4uCe6Hnj6VRblwPGaHNiLAzgzJ0kv8fEA0gt6h2JMpYMYiA90hNry_j_XZ-Ds-jv8PnXMyFQTmRYKkvJWEkxx5yAw3pqd9ZlZ4Q_wMK53koLCn4"/>
<div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
<span className="material-symbols-outlined text-6xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
</div>
</div>
<p className="font-headline text-lg font-bold group-hover:text-primary transition-colors">Midnight Run</p>
<p className="text-[10px] uppercase tracking-widest text-white/40">32 Tracks • 2h 45m</p>
</div>

<div className="group cursor-pointer">
<div className="aspect-square relative overflow-hidden rounded-xl bg-surface-container mb-4">
<img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Vaporwave grid and sunset representing Neon Dreams playlist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0jKF0_AlDz-zJYmNhFB6lyhun-PLKv0SnaG-BdXFw6PeSNAtl0J21ZRefYR6CiW8RygwxRmmRb7Z7pUdNYqrjC6FftWR5XThPT4uzBuCoHXQKFcuPpk5uguBgv-xuDEZPvIFSZGo7oTgNLRQs8c6q9bwqbfCjXW2OVBwnotCGoTa8P9dyPjUHeZLTD35wRgQ7TjgGVEfvnzfHkN3JqwY9H9sNRkPCm00DVT5NCUoUKmZ0Gxeg-EhHNO9QS-gtYCE49Ya0eirrZpQ"/>
<div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
<span className="material-symbols-outlined text-6xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
</div>
</div>
<p className="font-headline text-lg font-bold group-hover:text-primary transition-colors">Neon Dreams</p>
<p className="text-[10px] uppercase tracking-widest text-white/40">50 Tracks • 4h 12m</p>
</div>

<div className="group cursor-pointer">
<div className="aspect-square relative overflow-hidden rounded-xl bg-surface-container mb-4">
<img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="Dark moody club scene for Vocal Noir Selects" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhbdpTL2X6NGUcLQUcBOxXM8VjoS5W6RmN9fnaa7BAcXFVorB_-gD9vtj68On9AOTh_gq7dOLT2XT-JdBj6j98AoRBASq-jl38a3Rekf-CR-4N1Wi2kaSZwSLPiR_BiuixG9UA3uDfUg0e3GU9tGQt5wh2xqqZZS6zw87Khbrj4m_gNEvzIK_sGDUXpL7c1_TT6QJt8Wke1oRDdb9T4VDp6QAJvPPkxxq3qu_LJMEjyHs9WwNIgvdXYg4fZMe-5A6U83stPvJ44iw"/>
<div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
<span className="material-symbols-outlined text-6xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
</div>
</div>
<p className="font-headline text-lg font-bold group-hover:text-primary transition-colors">Vocal Noir Selects</p>
<p className="text-[10px] uppercase tracking-widest text-white/40">15 Tracks • 1h 05m</p>
</div>

<div className="group cursor-pointer">
<div className="aspect-square relative overflow-hidden rounded-xl bg-surface-container-high border border-white/5 flex flex-col items-center justify-center gap-2 mb-4 hover:bg-surface-bright transition-colors">
<span className="material-symbols-outlined text-white/20 text-4xl">add</span>
<span className="text-[10px] font-bold uppercase tracking-widest text-white/20">New Playlist</span>
</div>
</div>
</div>
</section>
</main>



    </div>
  );
}
