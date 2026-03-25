import React from 'react';
import { Link } from 'react-router-dom';
import './FriendActivityVocalNoir.css';

export default function FriendActivityVocalNoir() {
  return (
    <div className="FriendActivityVocalNoir-screen w-full h-full">
      

<nav className="fixed top-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-xl flex justify-between items-center px-8 h-20 w-full no-border bg-gradient-to-b from-[#0e0e0e] to-transparent shadow-[0_20px_40px_rgba(208,149,255,0.06)]">
<div className="flex items-center gap-8">
<span className="font-['Space_Grotesk'] font-bold text-2xl tracking-tighter text-3xl font-black text-[#d095ff] uppercase italic">Vocal Noir</span>
<div className="hidden md:flex items-center gap-6 font-body text-sm">
<Link  className="text-[#d095ff] hover:text-[#00f4fe] transition-colors duration-300"  to="/home" >Community</Link>
<Link  className="text-white/60 hover:text-[#00f4fe] transition-colors duration-300"  to="/search" >Discover</Link>
<Link  className="text-white/60 hover:text-[#00f4fe] transition-colors duration-300"  to="/home" >Radio</Link>
</div>
</div>
<div className="flex items-center gap-4">
<div className="relative group">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-primary transition-colors">search</span>
<input className="bg-surface-container-high border-none rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:ring-1 focus:ring-primary transition-all" placeholder="Follow Users..." type="text"/>
</div>
<button className="material-symbols-outlined text-white/60 hover:text-[#00f4fe] transition-colors duration-300 scale-95 active:opacity-80 transition-transform">notifications</button>
<button className="material-symbols-outlined text-white/60 hover:text-[#00f4fe] transition-colors duration-300 scale-95 active:opacity-80 transition-transform">account_circle</button>
</div>
</nav>

<aside className="fixed left-0 top-0 h-full w-64 z-40 bg-[#0e0e0e]/60 backdrop-blur-3xl flex flex-col py-8 px-4 gap-6 tonal layering surface-container-low shadow-2xl shadow-purple-900/10 pt-24 hidden lg:flex">
<div className="px-4">
<h2 className="font-['Space_Grotesk'] text-xl font-bold text-white">Vocal Noir</h2>
<p className="text-white/40 text-xs">The Sonic Gallery</p>
</div>
<div className="flex flex-col gap-1">
<Link  className="flex items-center gap-3 px-4 py-3 text-white/40 hover:text-white/80 hover:bg-white/10 transition-all font-['Inter'] font-medium text-sm hover:translate-x-1 duration-200"  to="/home" >
<span className="material-symbols-outlined">home</span> Home
            </Link>
<Link  className="flex items-center gap-3 px-4 py-3 text-white/40 hover:text-white/80 hover:bg-white/10 transition-all font-['Inter'] font-medium text-sm hover:translate-x-1 duration-200"  to="/liked-songs" >
<span className="material-symbols-outlined">library_music</span> Library
            </Link>
<Link  className="flex items-center gap-3 px-4 py-3 text-white/40 hover:text-white/80 hover:bg-white/10 transition-all font-['Inter'] font-medium text-sm hover:translate-x-1 duration-200"  to="/home" >
<span className="material-symbols-outlined">explore</span> Explore
            </Link>
<Link  className="flex items-center gap-3 px-4 py-3 text-white/40 hover:text-white/80 hover:bg-white/10 transition-all font-['Inter'] font-medium text-sm hover:translate-x-1 duration-200"  to="/home" >
<span className="material-symbols-outlined">queue_music</span> Playlists
            </Link>
<Link  className="flex items-center gap-3 px-4 py-3 text-white/40 hover:text-white/80 hover:bg-white/10 transition-all font-['Inter'] font-medium text-sm hover:translate-x-1 duration-200"  to="/home" >
<span className="material-symbols-outlined">radio</span> Radios
            </Link>
</div>
<div className="mt-4 px-4">
<button className="w-full py-3 bg-gradient-to-r from-primary to-primary-container rounded-xl text-on-primary font-bold text-sm hover:opacity-90 transition-opacity">
                Create Playlist
            </button>
</div>
<div className="mt-auto flex flex-col gap-1">
<Link  className="flex items-center gap-3 px-4 py-2 text-white/40 hover:text-white/80 font-['Inter'] font-medium text-sm"  to="/settings" ><span className="material-symbols-outlined">settings</span> Settings</Link>
<Link  className="flex items-center gap-3 px-4 py-2 text-white/40 hover:text-white/80 font-['Inter'] font-medium text-sm"  to="/home" ><span className="material-symbols-outlined">help</span> Support</Link>
</div>
</aside>

<aside className="fixed right-0 top-0 h-full w-72 z-40 bg-[#0e0e0e]/40 backdrop-blur-md flex flex-col border-l border-white/5 p-6 pt-24 hidden xl:flex">
<div className="mb-8">
<h3 className="font-['Inter'] text-xs uppercase tracking-widest text-[#00f4fe] mb-1">Social</h3>
<p className="text-white/30 text-[10px] uppercase font-bold">Community</p>
</div>
<nav className="flex flex-col gap-4">
<Link  className="flex items-center gap-3 text-[#00f4fe] opacity-100 hover:opacity-80 transition-opacity"  to="/home" >
<span className="material-symbols-outlined">group</span> Friend Activity
            </Link>
<Link  className="flex items-center gap-3 text-white/30 hover:text-white transition-opacity"  to="/home" >
<span className="material-symbols-outlined">sensors</span> Live Sessions
            </Link>
<Link  className="flex items-center gap-3 text-white/30 hover:text-white transition-opacity"  to="/home" >
<span className="material-symbols-outlined">hub</span> Groups
            </Link>
</nav>
<div className="mt-12">
<h4 className="text-[10px] font-bold text-white/40 uppercase mb-4 tracking-tighter">Collaborative Suggestions</h4>
<div className="flex flex-col gap-4">
<div className="group cursor-pointer bg-surface-container-low rounded-xl p-3 hover:bg-surface-container transition-colors">
<div className="flex gap-3 items-center">
<div className="w-10 h-10 rounded-lg bg-tertiary-container overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Vibrant abstract cover art for a shared playlist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMpqNkgaGtFtH4on5whvccsxnEN8jf2MOiFjeP_rMp5zBjclQ_jhl3zrIyS4h_uMRFy-kMjnQa8ZCJ6n2kaX2F1xsetqbUOVXnHwVcXnyCapgyi-ltXwTWtJCuGEPFUPe2j3NOyRpxu-nuEGYoJTcb3aUuZiTerIefaJVxEfbLqvEHXtYFcYc41Gwb1omoDj11l2Wn2i0C3cn93WRrshiarWF61OK5FSomJEInUpdRyku5D4fudN5NG2P0XdO_6oWyg7_wwQ3EVHQ"/>
</div>
<div>
<p className="text-xs font-bold text-white">Midnight Drive</p>
<p className="text-[10px] text-white/40">3 friends adding</p>
</div>
</div>
</div>
<div className="group cursor-pointer bg-surface-container-low rounded-xl p-3 hover:bg-surface-container transition-colors">
<div className="flex gap-3 items-center">
<div className="w-10 h-10 rounded-lg bg-secondary-container overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Neon gradient cover art for a collaborative mix" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGcr0ykH-KmTdAetVtUsQ8TO8D_fxsxDV_r-Ss-8pYHtf0LfGeaXA0TlaWwjHw_3X2DTCralgKXDW0NOjZh8_2UCZGU2HXp4ZFXpASXlcbOnvk2vOaAH6wLwmhsvFTvTLMF7pHq-hRFVjIWHu8-3DuBUkCRxRhYZbTjLENpr0yrx43OJZz6Q3oOF9VkiG-xIYS98Dnb3flfcb3jWm52tSSHUT6MYKFiSE3sMObYtEXNBe1tFXJ2aIg-8ee--lj2QC81OpzB-7w4Z4"/>
</div>
<div>
<p className="text-xs font-bold text-white">Techno Pulse</p>
<p className="text-[10px] text-white/40">Start with Alex</p>
</div>
</div>
</div>
</div>
</div>
</aside>

<main className="lg:ml-64 xl:mr-72 pt-28 pb-32 px-8 min-h-screen">
<header className="mb-12 relative">
<h1 className="font-headline font-black text-6xl md:text-8xl tracking-tighter uppercase italic leading-none opacity-90 text-glow-primary">Circle Activity</h1>
<p className="font-body text-secondary mt-2 tracking-[0.2em] uppercase text-xs font-bold">Real-time sonic heartbeat</p>
<div className="absolute -top-10 -right-4 opacity-10 pointer-events-none">
<span className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
</div>
</header>

<section className="mb-16">
<h2 className="font-headline text-2xl font-bold mb-6 flex items-center gap-2">
<span className="w-8 h-[2px] bg-primary"></span>
                Top Listeners This Week
            </h2>
<div className="grid grid-cols-1 md:grid-cols-4 gap-4">

<div className="md:col-span-2 md:row-span-2 bg-surface-container-low rounded-3xl overflow-hidden relative group p-8 flex flex-col justify-end min-h-[400px]">
<img className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" data-alt="Portrait of an influencer listening to music with high-end headphones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA64SBV9fiFabYr5tv8of3UTirQuchAihDwyl3pOZXYoAurdQowR708RhPqXpNYS47lQsXFRFKgBJ-AmfILtHi0VcsBTLdSWcLfo6jDtrvZYpchSdLoD_zjCTHhBpzJ61Wc40JmWuT2NVZbw2s9AeWs-ovrDwduc0eoN1bdxtQIWeQ8sjgYpUsCM8-SrmlvmDysxRCEnaJHVQlTIi2jpCf2ZUUYFn76Vm8YQ88U2w5FIdnvGgfMFz-TeZrCunY4L1OGxsGl7a0Lf1Q"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
<div className="relative z-10">
<span className="bg-primary text-on-primary text-[10px] font-black px-3 py-1 rounded-full uppercase mb-4 inline-block">Vibe Leader</span>
<h3 className="font-headline text-4xl font-bold text-white mb-2">Elena Rossi</h3>
<p className="text-white/60 text-sm mb-6 max-w-xs">Unmatched taste in Avant-Garde Jazz and Deep House. Curated 12 playlists this week.</p>
<button className="bg-white text-black px-6 py-3 rounded-full font-bold text-xs uppercase hover:bg-primary hover:text-on-primary transition-colors">View Profile</button>
</div>
</div>

<div className="bg-surface-container-high rounded-3xl p-6 flex flex-col justify-center items-center text-center gap-4 hover:bg-surface-bright transition-colors">
<div className="w-20 h-20 rounded-full border-4 border-secondary/20 p-1">
<img className="w-full h-full object-cover rounded-full" data-alt="Avatar of a male listener with a stylish haircut" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXkgpRAQVNuTPB3ahSWVsjVbMIK9fSjVh6NbRuI0G-ry4_WbgPNoGr_mcntqliDsBywJrsFhmr3gYsxu0O-lijPcNfLnIL70YzOX60Zduq05CJ22PMZ18a17KGJdX2xOP-r6QFz-CSOyWRM2HqBV1IBNVjcfKg6kcDvlhY9cA-uZ34BSP-fr5A95j0YFupEgrbUFD3eL6RVep0-Ir7wAYyOOprzDImSXxidRH9FQxbD2-PUJ4p9u85Nu8eWffuPnkbC4vcW3ScwfU"/>
</div>
<div>
<p className="font-bold text-lg">Marcus V.</p>
<p className="text-secondary text-[10px] font-bold uppercase">84hrs Streamed</p>
</div>
</div>
<div className="bg-surface-container-high rounded-3xl p-6 flex flex-col justify-center items-center text-center gap-4 hover:bg-surface-bright transition-colors">
<div className="w-20 h-20 rounded-full border-4 border-tertiary/20 p-1">
<img className="w-full h-full object-cover rounded-full" data-alt="Avatar of a smiling female listener" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiBeQZbQE_F4koXhu2DDMzXueoUV8K0K445smPiz_CDdFOZavtw2b4oehRdrVMtF0irvt2opfYbQ5pqoUxN09KDvaBX0EhfMLfOMcbP_qNKvTTJoe4GexBMujhRTEh1pO6616ogatxEj4aKcX0PL7b3eVTU6G181mZETy58wKMvkKfBEz9bBteuxwenjQVg67fjQExt8qPMhpj6jkZXaJe07Kf3tcIiaiq6xWNuuL-lDJFtSG7LIOPumyeV2naSPS91lA3JFwQUiM"/>
</div>
<div>
<p className="font-bold text-lg">Sarah K.</p>
<p className="text-tertiary text-[10px] font-bold uppercase">Vinyl Collector</p>
</div>
</div>
<div className="md:col-span-2 bg-primary/10 border border-primary/20 rounded-3xl p-6 flex items-center justify-between">
<div>
<p className="text-primary font-black uppercase text-xs mb-1">Weekly Insight</p>
<h4 className="text-xl font-bold text-white">Your circle is vibing to <span className="text-primary italic">Neo-Soul</span> today.</h4>
</div>
<span className="material-symbols-outlined text-primary text-4xl">trending_up</span>
</div>
</div>
</section>

<section>
<div className="flex items-end justify-between mb-8">
<h2 className="font-headline text-2xl font-bold flex items-center gap-2">
<span className="w-8 h-[2px] bg-secondary"></span>
                    Live Feed
                </h2>
<div className="flex gap-2">
<button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
<span className="material-symbols-outlined text-sm">filter_list</span>
</button>
<button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
<span className="material-symbols-outlined text-sm">more_vert</span>
</button>
</div>
</div>
<div className="space-y-6">

<div className="group bg-surface-container-low rounded-[2rem] p-6 flex flex-col md:flex-row gap-6 items-center transition-all hover:bg-surface-container">
<div className="relative w-full md:w-32 h-32 flex-shrink-0">
<img className="w-full h-full object-cover rounded-2xl shadow-xl shadow-primary/10" data-alt="Modern album cover with glowing geometric shapes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBo_Fp3qVwANAsOZVDfsvfxyq9DFkzruYHHgyjnc0pA1U5e0M3ESIwf1s4S8ZJ1JZzR17ewhd8XBPsRWaO8_vZX2-UHofGF-WDorZqXuJb8pYd22XQ6YLrYqX8Q5xP54iqhUzqOOlAdNR4k5X00mY62wi8syiV_IaFOa9UvhBfWUj4iBwy3bXUv9a8FSEp-lRQW3OuKoKX0TksQ4CceCp8j3tTu9pjN6t3Y0nmyeTi8ddu_he6Va2bB-chviHYRo8Sp5QrDk6MmL-4"/>
<div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full border-4 border-surface overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Friend avatar small" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCu_rJ8SS0420omp4tVg2kMiJJeaJKe7ujLyLey9t6tT177WEczvbCzNuFuj3kiZbT8LHnO8mEEjlan9ObGB1kcfY4JVg-BGCJzA-m-yDjqU1GsYFY_e9imZF8FUaDydgoKltTu6yAcfJCKUgDigNraFr1tm9-k79GEmqfHsedA8oSssZfRT0c1a7HRQkzoLcDp0WrjmpTVrLH6EaboyjmLWCarFXkbQeXajRGxIhNi5bjMrvshnZngSGwi96gPNnaMEpzJBaTx2bg"/>
</div>
</div>
<div className="flex-grow">
<div className="flex items-center gap-2 mb-1">
<span className="text-white font-bold">David Chen</span>
<span className="text-white/40 text-xs">• Listening now</span>
</div>
<h3 className="font-headline text-2xl font-bold text-white group-hover:text-primary transition-colors">Hyper-Reality</h3>
<p className="text-white/60 font-medium">Digital Nostalgia • <span className="italic text-xs">Vaporwave Phase</span></p>
</div>
<div className="flex flex-col gap-2 w-full md:w-auto">
<button className="flex items-center justify-center gap-2 bg-secondary text-on-secondary-fixed px-6 py-3 rounded-full font-bold text-xs uppercase hover:scale-105 transition-transform">
<span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>sensors</span>
                            Listen Along
                        </button>
<button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-full font-bold text-xs uppercase transition-colors">
<span className="material-symbols-outlined text-sm">add</span>
                            Add to Queue
                        </button>
</div>
</div>

<div className="group bg-surface-container-low rounded-[2rem] p-6 flex flex-col md:flex-row gap-6 items-center transition-all hover:bg-surface-container">
<div className="relative w-full md:w-32 h-32 flex-shrink-0">
<img className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-500" data-alt="Album cover with disco ball reflections" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8kz03-8OmrEoXZc8TEEaWXda49hG84pLKCa1vlIuerUEGK6S7duiWpVA94JX57Xk0Yu32uiP7vNIdP9dqETeWOfhJYTf8NeF8gFwhyaq3T-hQ36XoqxB77Ymm31tpxo_UBVVcefVMoGF9xoBW05APVxE3r1iO93Q6HcmW8NvtySCrMs2JP3gXquv2cy-Ag6pQoZJCCMFT7_ezLEfue-bpy5ojgsY0F12rYTx4B7jT3Fe_yTY-tZtJE3ftNjjmCUwHeLG3xairLtg"/>
<div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full border-4 border-surface overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Friend avatar small" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUNMWf3Gy7dnLoWYdr8jULxlZyRUmq_l4y4G2sdKiTdIwH-Wgnpx40xQxqOFyIv30XDuXXCr9buE_5iVqyMqaugDh_pJH6fvun0un8SGzwXsig3XANfb_mptpPdJWXzBdMS0KAyuuegtAHhFlIUg9MxQ0c8wnyNKMZ4jUBTCOV7QgtYWJ734wKLFT3eKSmETpYDSnKBp_0CMrBDAyBtDH6dTxYw0P__SCL2_r9h_flRvk91Nf272y7Cao1N7Rx_ArIG_xiilfzLsA"/>
</div>
</div>
<div className="flex-grow">
<div className="flex items-center gap-2 mb-1">
<span className="text-white font-bold">Sofia Martinez</span>
<span className="text-white/40 text-xs">• Discovered 45m ago</span>
</div>
<h3 className="font-headline text-2xl font-bold text-white group-hover:text-tertiary transition-colors">Midnight Cityscape</h3>
<p className="text-white/60 font-medium">The Neon Dream • <span className="italic text-xs">Lo-Fi Cinematic</span></p>
</div>
<div className="flex flex-col gap-2 w-full md:w-auto">
<button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-full font-bold text-xs uppercase transition-colors">
<span className="material-symbols-outlined text-sm">favorite</span>
                            Like Discovery
                        </button>
</div>
</div>

<div className="group bg-surface-container-low rounded-[2rem] p-8 border border-white/5 relative overflow-hidden">
<div className="absolute top-0 right-0 p-4">
<span className="material-symbols-outlined text-secondary/20 text-6xl rotate-12">hub</span>
</div>
<div className="flex items-center gap-4 mb-6">
<div className="flex -space-x-4">
<img className="w-10 h-10 rounded-full border-2 border-surface" data-alt="Avatar 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUaaedSqAfzPDyDXNK-im5fqiQFBKVMhprh1aaekc9X4mclr5s-n7A6D5pRbwsd3vBTJdMKMcScAUdsYPvoJlvt5bGFjx3p4hz0XsoMCdadne7kTl4EOIkM4callGnc5nUcXrg4IRtAEinEnpBAtdT0XyZ_QkGPEHBloW3THt6mF0FDJiIG1ma94dzpYRlouWPlpeSliC1GkreYlhXkAFReFylzQ-186uYf8zo_CHU_j1Z_Cs4YGtcTrCCVn1OyR2zGCt8qhQq0zo"/>
<img className="w-10 h-10 rounded-full border-2 border-surface" data-alt="Avatar 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzw7lJH48YyP0Hv5zHz7CJyJbAG1b-HaZZOAUFsJl7p4r07thVZuw_0LXF21Bj-Ekp3Hq3xIeShB66JjLVzOtCfFnREWqc5N_L35GlPWGySGcuPGXFEXRJdtY-NqbvBb5ZryG8em9w7VTtS2K7fuG3vUUXtSo5YVfnoGTeYe9cYQa1hgDRup6eAI_LBAZggCAJJ3rayJDoQeZ2R0fLUu-CDMfOqmG4hZ41zx2pPTPkGWsN1NBTPA-sjzbKI_2aYk_GKPI7Pb5Klzc"/>
<img className="w-10 h-10 rounded-full border-2 border-surface" data-alt="Avatar 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFq8MkDfmkAlPeFMZCwUP0FiRsWCjJ5AG7Q1XZndszIcOndCmxAv3_jByAQ5L9d9WE7mEIr_L2lK17ATBebeUK2vlpIduLoPOH35Ohi0Tat7ofULnbHr6ETcudhefN1-770vnX21pQMfUvv9aAx6etUKVrkiwtYHvaLjx_OnNM5S_7mT0tpt7zwFb3GSWk6y0UdXntFbKtZtpUvej1tM3ulB8XkRAOUVXOfbki3V4j9M-9oTFABt8G9n7H7R5Ejf4Fc1VrZf0iz9M"/>
</div>
<p className="text-sm font-bold text-white/80"><span className="text-secondary">3 Friends</span> are creating a new Playlist: <span className="italic font-headline text-white">"Summer Eclipse"</span></p>
</div>
<div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
<div className="min-w-[120px] aspect-square rounded-xl bg-surface-container overflow-hidden">
<img className="w-full h-full object-cover" data-alt="A track in the playlist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoW2F-7M12c-lkBZqXnycGgvxwTUg9F7pfg0bRVU77Pia1EbOA14ltO6wjNKlhPHs6u_NMf0_CqjLcIW7xRR1FWIMoTJ_dAt18V0hN-Dp4HvvuAAFIvjsNdEhjqFJzeKF0OgstWQpZBzFDspzyCm_YlNZHYPx66Zg2kxe5YzftcW2MCw74rcUB7AVKbH6fe7cXXYxVJf-EWEBLtae2zrPoGCfLw9e9jbxpz1WcAjXk0dCI4bwnBml7i8ZXH23r2NpQn3g_cvTmnME"/>
</div>
<div className="min-w-[120px] aspect-square rounded-xl bg-surface-container overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Another track in the playlist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYw4eVBSBgVgUKOdf-OpsBDlyJSJ88tU6fnhDa0U388N_hpGeCYnJOVbKWIHYjMmEiu-5DvSxB9lJe91rcg-PnUKp-tZ9lRqRiQU0Zj7TzxMR9OYjQJk8fYIsn4Bk0R3yRXKuKQTOCR2kNTLZgFZw93a6cv2UklD73WrB5BZxxhlHj63sxJN-GheczQyHbAu7pAUWCPRKL-5bs8zcGHvDfgzTlFLeQ0HUS66I38bV2HesHc3ZwItvhVUhtYo_OhE1HWshPK0uB4-E"/>
</div>
<button className="min-w-[120px] aspect-square rounded-xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-colors group/btn">
<span className="material-symbols-outlined text-white/40 group-hover/btn:text-secondary">add</span>
<span className="text-[10px] font-bold text-white/40 uppercase">Suggest Track</span>
</button>
</div>
</div>
</div>
</section>
</main>

<footer className="fixed bottom-0 w-full h-24 z-50 bg-[#0e0e0e]/70 backdrop-blur-[30px] flex justify-between items-center px-12 w-full no-line bg-surface-container-high shadow-[0_-10px_40px_rgba(208,149,255,0.1)]">

<div className="flex items-center gap-4 w-1/3">
<div className="w-14 h-14 rounded-lg overflow-hidden shadow-lg shadow-primary/20">
<img className="w-full h-full object-cover" data-alt="Album art of current track" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMbIUmelHe8i2QnATAGyqXNB25JnPdmXYnIxYkGBVPiLRFl7x4uruYZd9_jD6qStWxE-S4lON0S1HI-lWDQQXv0agRaceG6iNvXjZCqwz06anpEljugsAmr6ywovp7INDbmgWbKeEvBN5MJdt2iyrtEK0P6edlE1E0b3pDS6cGEM3ubA-qlyD0uuPMrpPVKLNZrHShkLIWLQGytZzOfCc9JAVQcRktthNlVm_H7q6nQaQreC5qkGBF9Wkvug5GoctJdqWi4IRaZ0g"/>
</div>
<div>
<p className="font-['Inter'] text-[10px] font-bold uppercase text-[#d095ff]">Now Playing</p>
<h5 className="text-sm font-bold text-white leading-tight">Hyper-Reality</h5>
<p className="text-xs text-white/40">David Chen &amp; You</p>
</div>
</div>

<div className="flex items-center gap-8 justify-center w-1/3">
<button className="material-symbols-outlined text-white/50 hover:text-[#ff6b98] transition-all">shuffle</button>
<button className="material-symbols-outlined text-white/50 hover:text-[#ff6b98] transition-all">skip_previous</button>
<button className="material-symbols-outlined text-[#d095ff] scale-150 hover:scale-125 transition-all" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</button>
<button className="material-symbols-outlined text-white/50 hover:text-[#ff6b98] transition-all">skip_next</button>
<button className="material-symbols-outlined text-white/50 hover:text-[#ff6b98] transition-all">repeat</button>
</div>

<div className="flex items-center gap-6 justify-end w-1/3">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[#00f4fe] text-sm">sensors</span>
<span className="text-[10px] font-bold text-[#00f4fe] uppercase tracking-wider">Listening with David</span>
</div>
<button className="material-symbols-outlined text-white/50 hover:text-[#d095ff] transition-all">devices</button>
<button className="material-symbols-outlined text-white/50 hover:text-[#d095ff] transition-all">volume_up</button>
<button className="material-symbols-outlined text-white/50 hover:text-[#d095ff] transition-all">queue_music</button>
</div>
</footer>

    </div>
  );
}
