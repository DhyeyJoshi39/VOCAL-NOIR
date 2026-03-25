import React from 'react';
import { Link } from 'react-router-dom';
import './SearchResultsVocalNoir.css';

export default function SearchResultsVocalNoir() {
  return (
    <div className="SearchResultsVocalNoir-screen w-full h-full">
      

<header className="fixed top-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-xl flex justify-between items-center px-8 h-20 w-full no-border bg-gradient-to-b from-[#0e0e0e] to-transparent shadow-[0_20px_40px_rgba(208,149,255,0.06)]">
<div className="flex items-center gap-12">
<h1 className="text-3xl font-black text-[#d095ff] uppercase italic font-['Space_Grotesk'] tracking-tighter">Vocal Noir</h1>
<div className="hidden md:flex items-center gap-8 font-['Space_Grotesk'] font-bold text-2xl tracking-tighter">
<button className="text-[#d095ff] hover:text-[#00f4fe] transition-colors duration-300">Home</button>
<button className="text-white/60 hover:text-[#00f4fe] transition-colors duration-300">Library</button>
</div>
</div>
<div className="flex-1 max-w-xl mx-12">
<div className="relative flex items-center bg-surface-container-high rounded-full px-6 py-2.5 group">
<span className="material-symbols-outlined text-white/40 group-focus-within:text-primary transition-colors">search</span>
<input className="bg-transparent border-none focus:ring-0 text-on-surface w-full ml-3 font-body" placeholder="Search artists, songs, podcasts..." type="text" value="The Midnight Echo"/>
</div>
</div>
<div className="flex items-center gap-4">
<button className="material-symbols-outlined text-white/60 hover:text-[#00f4fe] transition-colors duration-300">notifications</button>
<button className="material-symbols-outlined text-white/60 hover:text-[#00f4fe] transition-colors duration-300">account_circle</button>
</div>
</header>

<aside className="fixed left-0 top-0 h-full w-64 z-40 bg-[#0e0e0e]/60 backdrop-blur-3xl flex flex-col py-8 px-4 gap-6 tonal layering surface-container-low shadow-2xl shadow-purple-900/10 pt-24 hidden md:flex">
<div className="px-4">
<p className="font-['Space_Grotesk'] text-xl font-bold text-white mb-1">Vocal Noir</p>
<p className="text-xs text-white/40 uppercase tracking-widest">The Sonic Gallery</p>
</div>
<nav className="flex flex-col gap-1">
<Link  className="flex items-center gap-4 py-3 px-4 rounded-xl text-white/40 hover:text-white/80 hover:bg-white/10 transition-all hover:translate-x-1 duration-200"  to="/home" >
<span className="material-symbols-outlined">home</span>
<span className="font-['Inter'] font-medium text-sm">Home</span>
</Link>
<Link  className="flex items-center gap-4 py-3 px-4 rounded-xl text-white/40 hover:text-white/80 hover:bg-white/10 transition-all hover:translate-x-1 duration-200"  to="/liked-songs" >
<span className="material-symbols-outlined">library_music</span>
<span className="font-['Inter'] font-medium text-sm">Library</span>
</Link>
<Link  className="flex items-center gap-4 py-3 px-4 rounded-xl text-[#d095ff] font-bold border-r-2 border-[#d095ff] bg-white/5 transition-all hover:translate-x-1 duration-200"  to="/home" >
<span className="material-symbols-outlined">explore</span>
<span className="font-['Inter'] font-medium text-sm">Explore</span>
</Link>
<Link  className="flex items-center gap-4 py-3 px-4 rounded-xl text-white/40 hover:text-white/80 hover:bg-white/10 transition-all hover:translate-x-1 duration-200"  to="/home" >
<span className="material-symbols-outlined">queue_music</span>
<span className="font-['Inter'] font-medium text-sm">Playlists</span>
</Link>
<Link  className="flex items-center gap-4 py-3 px-4 rounded-xl text-white/40 hover:text-white/80 hover:bg-white/10 transition-all hover:translate-x-1 duration-200"  to="/home" >
<span className="material-symbols-outlined">radio</span>
<span className="font-['Inter'] font-medium text-sm">Radios</span>
</Link>
</nav>
<div className="mt-4 px-4">
<button className="w-full py-3 bg-primary text-on-primary font-bold rounded-full scale-95 active:opacity-80 transition-transform">Create Playlist</button>
</div>
<div className="mt-auto flex flex-col gap-1">
<Link  className="flex items-center gap-4 py-2 px-4 text-white/40 hover:text-white/80 transition-all"  to="/settings" >
<span className="material-symbols-outlined">settings</span>
<span className="text-sm">Settings</span>
</Link>
<Link  className="flex items-center gap-4 py-2 px-4 text-white/40 hover:text-white/80 transition-all"  to="/home" >
<span className="material-symbols-outlined">help</span>
<span className="text-sm">Support</span>
</Link>
</div>
</aside>

<aside className="fixed right-0 top-0 h-full w-72 z-40 bg-[#0e0e0e]/40 backdrop-blur-md flex flex-col border-l border-white/5 p-6 pt-24 hidden lg:flex">
<div className="mb-6">
<p className="font-['Inter'] text-xs uppercase tracking-widest text-[#00f4fe] mb-1">Social</p>
<p className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Community</p>
</div>
<div className="flex flex-col gap-6">
<div className="flex items-center gap-3 opacity-100 hover:opacity-80 transition-opacity">
<div className="w-10 h-10 rounded-full bg-surface-container-high relative">
<img className="w-full h-full rounded-full object-cover" data-alt="User profile avatar of a friend" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4430PYnWpAAIk-wfxWYVbhT_7dupjed1tKVGHkobs9HkgbKhtK49Op4QznbCh7P7F7CklwDQcWGjr00fEh6fsqAk6IZ9UbxtlqKrKgWYbANx8DsLbvuvHGgJySiit1oIrOqVy9Xzw4isLBVLp__ZDasujq9sIj8Bbbt5Zf-pOW7pgJIokQoBCWtDo66GScUfZBvkGz7RE7TedogBtSX8oGNFyYmNsFjSL766Q4Y1n1PVgfzRnk13eTN6quZ-LbK54zx80Rn69rAU"/>
<div className="absolute bottom-0 right-0 w-3 h-3 bg-secondary rounded-full border-2 border-background"></div>
</div>
<div>
<p className="text-xs font-bold">Alex Chen</p>
<p className="text-[10px] text-white/40">Listening to <span className="text-secondary">Neon Dreams</span></p>
</div>
</div>
<div className="flex items-center gap-3 opacity-100 hover:opacity-80 transition-opacity">
<div className="w-10 h-10 rounded-full bg-surface-container-high relative">
<img className="w-full h-full rounded-full object-cover" data-alt="User profile avatar of a male friend" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZkKJ27hjazXovPNllArFXp6YhIm0L4mVovFP-Kx4sd1CHuMnh0nFOBNaqI7FBGifHPFemAUfM8q54FnD0vGacC2lr1LaLEljRLWMOReIfNU--Rtc1wFIpvHoTTrlEvVi0CtjqjjPLCaUSkcV19LxBl6I4UimiY1FIp6F8i8YnezWGq-hB2lEk4gQSF_gwrG4hIh2VaehJHNu82epy7mKYAeVFIW-O0mUzUxJIGTKaDfZ5TUtrnBK_-cILWLW-oWogB68U1rnrI3U"/>
<div className="absolute bottom-0 right-0 w-3 h-3 bg-white/20 rounded-full border-2 border-background"></div>
</div>
<div>
<p className="text-xs font-bold">Jordan Vibe</p>
<p className="text-[10px] text-white/40">Offline 2h ago</p>
</div>
</div>
</div>
</aside>

<main className="md:ml-64 lg:mr-72 pt-24 pb-32 px-8 min-h-screen">

<div className="flex items-center gap-4 mb-12 overflow-x-auto no-scrollbar pb-2">
<button className="px-6 py-2 bg-primary text-on-primary rounded-full font-bold text-sm">All</button>
<button className="px-6 py-2 bg-surface-container-high text-white hover:bg-surface-bright transition-colors rounded-full font-medium text-sm">Songs</button>
<button className="px-6 py-2 bg-surface-container-high text-white hover:bg-surface-bright transition-colors rounded-full font-medium text-sm">Artists</button>
<button className="px-6 py-2 bg-surface-container-high text-white hover:bg-surface-bright transition-colors rounded-full font-medium text-sm">Albums</button>
<button className="px-6 py-2 bg-surface-container-high text-white hover:bg-surface-bright transition-colors rounded-full font-medium text-sm">Playlists</button>
</div>
<div className="grid grid-cols-1 xl:grid-cols-12 gap-12">

<section className="xl:col-span-5">
<h2 className="font-display text-2xl font-black italic uppercase tracking-tight text-white/40 mb-6">Top Result</h2>
<div className="bg-surface-container-low p-8 rounded-3xl relative overflow-hidden group hover:bg-surface-container transition-all duration-500 shadow-2xl shadow-primary/5">
<div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/20 blur-[100px]"></div>
<div className="relative z-10">
<div className="w-24 h-24 mb-6 rounded-full overflow-hidden shadow-2xl shadow-primary/20">
<img className="w-full h-full object-cover" data-alt="High-fashion artistic portrait of the artist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDK6EsMOok8OGbZ8MGJFxUwBPbghA2OF3_RS9vOhEcdSM0j5XWx14d7WJSJ9AtU5Tp-X0mbGcEDNGuWbyw0edCodB9g_TdEtLeLiAqOeBU5sOiP_17QWVU_p5pgocdFilO_Lpfb6NA0yA30kIbXR5HWBedSWoYPv0MGabfPFQAAVqoEVJNrHb1rST4U0nGv8NMj67wecSOaiE5D04BwR3hN0Xt434QilKXk1IAVgmjJm2zQ_zIe4jgKTbOjkRwY2WippJyjcNbfMI8"/>
</div>
<h3 className="font-display text-5xl font-black mb-2 tracking-tighter">The Midnight Echo</h3>
<p className="font-label text-sm uppercase tracking-widest text-primary mb-6">Artist • Alternative Noir</p>
<div className="flex gap-4">
<button className="bg-primary hover:bg-primary-container text-on-primary px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                                Play
                            </button>
<button className="bg-white/5 hover:bg-white/10 px-4 py-3 rounded-full transition-all">
<span className="material-symbols-outlined">favorite</span>
</button>
</div>
</div>
</div>
</section>

<section className="xl:col-span-7">
<div className="flex justify-between items-end mb-6">
<h2 className="font-display text-2xl font-black italic uppercase tracking-tight text-white/40">Songs</h2>
<button className="text-xs font-bold uppercase tracking-widest text-secondary hover:text-white transition-colors">View All</button>
</div>
<div className="space-y-1">

<div className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-bright transition-all group cursor-pointer">
<div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
<img className="w-full h-full object-cover" data-alt="Abstract dark aesthetic album cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBb0NgfCgF9qTCIHHg5g21YlV6eK8nQL6UoHTtYtSoyfQ4Z9bLLIZPd42eu44QLTWGf2kotTGiyBucVTlTOhD-vSf1yg2W_1ig5hnxxTeaYRHTdhkjPx_hM-NttUUXupy2pLt6WA78BkFRB8bX3iO9f5FGqPTDXEzixd4W_fISEph3pYM-0hH0EdFgW8nz_ZN2eVqLc-mKHaP-rK_NOuHXVOp7np8wWieRromG-S0RJp_58xKWs0sS_vZmiuVBvbsEdEgOU-1rXGr0"/>
</div>
<div className="flex-grow">
<h4 className="font-body font-bold text-sm">Ghost Protocol</h4>
<p className="font-body text-xs text-white/40">The Midnight Echo</p>
</div>
<span className="text-xs text-white/40 font-mono">04:22</span>
<button className="material-symbols-outlined text-white/0 group-hover:text-white/40 transition-all">more_horiz</button>
</div>

<div className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-bright transition-all group cursor-pointer bg-white/5">
<div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 relative">
<img className="w-full h-full object-cover opacity-60" data-alt="Neon liquid gradient album art" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFjM47RhBte_K3JHDj11e-z4Sb0ZbpT1Fb3KwR639QmI6tNmwXJp8sZcJtRmpnlDFnzM45as7sGWkXj8UvtXuplHyGSFpKr32kPA6py-v2dNHNg6HSJ9c73pSaDU933-P-2CWQS13LJu7fEwYypfKfs1_bnREuvuc-XDiJJChcoVoqYCPY9PitVEAAz8F1IiknMPwC3lYYNvaZdIIl2CfB76JmKJfA27BHvxLQ0-IM5fqGrnoWsgPSrw3NcerPSvU1TlG2Abi_Cw4"/>
<div className="absolute inset-0 flex items-center justify-center">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>equalizer</span>
</div>
</div>
<div className="flex-grow">
<h4 className="font-body font-bold text-sm text-primary">Velvet Static</h4>
<p className="font-body text-xs text-white/40">The Midnight Echo</p>
</div>
<span className="text-xs text-primary font-mono">03:45</span>
<button className="material-symbols-outlined text-white/40">more_horiz</button>
</div>

<div className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-bright transition-all group cursor-pointer">
<div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
<img className="w-full h-full object-cover" data-alt="Concert stage lights album art" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDHD_1y8TUF0bfkyCsrhF2LX3voFRbb9jMzaLWKny7GBHNI7VAR6-KipdUWKVwplq-ff7m6HDn4MhGjM0VEJva3LJAYPwmVDqTbZ8WosSAoM6IOKrxGcL9aaoq7YxFzlsp-oSo3_LTwGdKts6LvqB-fl9y737Dv87U0coA1fcqNFjj0-eeWS8pRAWKuAfR_xr4-mFnh6DukFDtVzYB1c0hE4EodsYWapB0UKknnSEApgZm15m_xOCF8KsyhsV843XK9ipp0DwCgJw"/>
</div>
<div className="flex-grow">
<h4 className="font-body font-bold text-sm">Shadow Frequency</h4>
<p className="font-body text-xs text-white/40">The Midnight Echo</p>
</div>
<span className="text-xs text-white/40 font-mono">05:11</span>
<button className="material-symbols-outlined text-white/0 group-hover:text-white/40 transition-all">more_horiz</button>
</div>
</div>
</section>
</div>

<section className="mt-20">
<div className="flex justify-between items-end mb-8">
<h2 className="font-display text-2xl font-black italic uppercase tracking-tight text-white/40">Albums</h2>
</div>
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">

<div className="group cursor-pointer">
<div className="aspect-square rounded-2xl overflow-hidden mb-4 relative shadow-2xl transition-transform duration-300 group-hover:-translate-y-2">
<img className="w-full h-full object-cover" data-alt="Dark architectural shadows album art" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiMi7TtM0hUX_hq3MzwwS-8PXg4WvhqYITuJfqgLdhJ4S4N4uum-5rzOcxh_iIuFSp3Ildc8u5IybIhGDCZtc4J9fvtXsj_lWTUbSCrM0wikjwCEZEjPANbPS6u_rfh2P7fL93-B4hDJlYlX7uvox3kvZIOIlvIKOZWZAiMHbD5cCPtU_GOsZ6nEHiI4wfU3_SfsWjAs9nNGlkJmr8VOX-LYkZ4ApblG_X4opnmQTxDWOJcOQm0jNo_EquLMjxPq2oLt5djdkNi2M"/>
<div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
<div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-on-primary shadow-xl">
<span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
</div>
</div>
</div>
<h4 className="font-body font-bold text-sm mb-1 group-hover:text-primary transition-colors">Monolith</h4>
<p className="font-label text-[10px] text-white/40 uppercase tracking-widest">2023 • Album</p>
</div>

<div className="group cursor-pointer">
<div className="aspect-square rounded-2xl overflow-hidden mb-4 relative shadow-2xl transition-transform duration-300 group-hover:-translate-y-2">
<img className="w-full h-full object-cover" data-alt="Brutalist concrete texture album art" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWFOnCEvMRJybimfbhA74wc8qoSp7E7pR1_pp8Hs-0V3YpEc1JEbgNvQnuL17aoHvfrQS0qLhIMzZcS3jgTMnIJBrDKHD6BSNmEmnf8Gs89KhmNfnjwIQcD2CBt7zzvCT-MQRqq6pa1k-UXl81mvQwGTIPYEjnNVJy95FxaNSAAttjnMKBbKqt3ICNRZ5vY_4Etn8guhi7orYmhmtEn973Oj9KAjXn3M5IlUahtuyCnaMHYmkK6pvUwB6ZFqJmgRfJKn2I5jyMoT0"/>
</div>
<h4 className="font-body font-bold text-sm mb-1 group-hover:text-primary transition-colors">Static Void</h4>
<p className="font-label text-[10px] text-white/40 uppercase tracking-widest">2022 • EP</p>
</div>

<div className="group cursor-pointer">
<div className="aspect-square rounded-2xl overflow-hidden mb-4 relative shadow-2xl transition-transform duration-300 group-hover:-translate-y-2">
<img className="w-full h-full object-cover" data-alt="Surreal geometric 3D album art" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAH3YtNdtmd2hwzsuI-Fup6vJN9SlF8TlwVcz2kKwcASiNKjd7v7Y9zP9fsW_ldSvaA8Fi9wJai4mXcGNi0nhk0pZB5NGS9HLB4BKPVNhZFAhHLIaOolg2COtbHZ1pMQbQrkZoi6UhCm0NQnYNzpfhPmRxt3f-9bQEvYaSZVZtK7H3DSW8D4k2RLjpKOxEpvtwjkBvSV6NVbPbuGW60WG09hTmpvmFkC5ODXRuf9VRjXqfl2R3smMnVBJjO93azmRZOmxfp7ySmLGM"/>
</div>
<h4 className="font-body font-bold text-sm mb-1 group-hover:text-primary transition-colors">Electric Noir</h4>
<p className="font-label text-[10px] text-white/40 uppercase tracking-widest">2021 • Album</p>
</div>
</div>
</section>

<section className="mt-20">
<div className="flex justify-between items-end mb-8">
<h2 className="font-display text-2xl font-black italic uppercase tracking-tight text-white/40">Artists</h2>
</div>
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">

<div className="flex flex-col items-center group cursor-pointer text-center">
<div className="w-32 h-32 rounded-full overflow-hidden mb-4 relative shadow-2xl transition-transform duration-500 group-hover:scale-105">
<img className="w-full h-full object-cover" data-alt="Portrait of artist Echo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAG3SpDAUSbuDmfgoW2O1aNFe_RALH2HR-Dx48XMd-RAPj33mxedwFdg__Opea8N2lT8e2Lf_3ziDZZFTJRfm1mvVm4s_4qJktvMmLw7KmP1CYANCQkwUeFLvDuyp602DMUwiMNRfPkzEIdqvXOSN3a5kstGPb-aJYh6NyttXoKm9-DHvTCxSwMfr-hP7Wu-FnFsYiu6kgWggaAs9STLaC9A2kJC34R4tjZfZPQ7Vdtu_LnvPVPc0OcLFTpxNAxhmVWKtgjw97U0z4"/>
</div>
<h4 className="font-body font-bold text-sm mb-1 group-hover:text-primary transition-colors">The Midnight Echo</h4>
<p className="font-label text-[10px] text-white/40 uppercase tracking-widest">Artist</p>
</div>

<div className="flex flex-col items-center group cursor-pointer text-center">
<div className="w-32 h-32 rounded-full overflow-hidden mb-4 relative shadow-2xl transition-transform duration-500 group-hover:scale-105">
<img className="w-full h-full object-cover" data-alt="Portrait of artist Male Vocalist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAP02hSKhwRcLErxSBP00dOY7ueNDSpgr4DAq-wslNANTF11jh2tkyXxNzaWmMrFnnKAF_O4HCEjnPPxZQhdsCj7tqNM9YaJWTLe0xYkQc7QIa5326w2a0S53Lt2SiK1d1pVKmkYGpdebyG93wpNXvA_AFtM6O_uL5_spq6L-uZvUq2Z5MQOOjARIsvorLdgvOu4-0HqMqvD_zHEaD9qu68a_YlU4w3v41K7bv9FZFQE_tpMXSrO-7ndjKK9BhuK7Zbk--6nPi_6mI"/>
</div>
<h4 className="font-body font-bold text-sm mb-1 group-hover:text-primary transition-colors">Noir Theory</h4>
<p className="font-label text-[10px] text-white/40 uppercase tracking-widest">Artist</p>
</div>

<div className="flex flex-col items-center group cursor-pointer text-center">
<div className="w-32 h-32 rounded-full overflow-hidden mb-4 relative shadow-2xl transition-transform duration-500 group-hover:scale-105">
<img className="w-full h-full object-cover" data-alt="Portrait of female synth artist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLxN8938WyAwAcLHugkU2idzuDYpCc4rX0GFKsv91Yg2ZgjOcLIcgqHDpNOW9U-xD1tkC7rBsoSuhLTPwVtbxoG45fN2VgxahBFuNsBkXCr-Oe7kmVcCD_Mw6Ko_CKQh6rgTIVOttfWBPcs7O2uIEgQTdk5GFYukzJkUlI2Fg3E6gu5-Q2h6sT4Mbg3oTuf3EuIlAdhvrNRH0_c-7ES9OmWZBZN-GY2wT64C8DdcnvtroiM5jlKiPX3L0IsxgH4JA_TQErOrlEx80"/>
</div>
<h4 className="font-body font-bold text-sm mb-1 group-hover:text-primary transition-colors">Echo Park</h4>
<p className="font-label text-[10px] text-white/40 uppercase tracking-widest">Artist</p>
</div>
</div>
</section>
</main>

<footer className="fixed bottom-0 w-full h-24 z-50 bg-[#0e0e0e]/70 backdrop-blur-[30px] flex justify-between items-center px-12 w-full no-line bg-surface-container-high shadow-[0_-10px_40px_rgba(208,149,255,0.1)]">

<div className="flex items-center gap-4 min-w-[240px]">
<div className="w-14 h-14 rounded-lg overflow-hidden shadow-lg shadow-primary/20">
<img className="w-full h-full object-cover" data-alt="Active track album artwork" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFOasiLF5pXX5dAtwQUrN12jiNQydMc_txwv4pGT61Yo3XBH5Isngd94mPGfTtspT-EdxLDT0MLp3290UTSUm4PUQqfyeJRtKDSx0SVnomc9wLNOV9673Y_lQj0n4_Xm4Dc4z_3gPUYEzSm9FI4zKEBvbWorN2dS1Yskz6O2WJrX5S_LoGMVAhvHSJj8_aUSlpwDDlBZf-OmBU_YsIHhAGlkZXqO_IkJBZKMwKKq1YNG6GE7MRJW9giuNXgwEIrT96AG62OGmKUyA"/>
</div>
<div>
<p className="font-body font-bold text-sm">Velvet Static</p>
<p className="font-body text-xs text-white/40">The Midnight Echo</p>
</div>
<button className="material-symbols-outlined text-primary ml-2 hover:scale-110 transition-transform">favorite</button>
</div>

<div className="flex flex-col items-center gap-2 max-w-lg w-full px-8">
<div className="flex items-center gap-6">
<button className="material-symbols-outlined text-white/40 hover:text-white transition-all">shuffle</button>
<button className="material-symbols-outlined text-white/80 hover:text-white transition-all">skip_previous</button>
<button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>pause</span>
</button>
<button className="material-symbols-outlined text-white/80 hover:text-white transition-all">skip_next</button>
<button className="material-symbols-outlined text-white/40 hover:text-white transition-all">repeat</button>
</div>
<div className="w-full flex items-center gap-3">
<span className="text-[10px] text-white/40 font-mono">1:45</span>
<div className="flex-grow h-1 bg-white/10 rounded-full relative overflow-hidden group">
<div className="absolute inset-y-0 left-0 w-[45%] bg-primary"></div>
<div className="absolute left-[45%] top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
</div>
<span className="text-[10px] text-white/40 font-mono">3:45</span>
</div>
</div>

<div className="flex items-center gap-4 min-w-[240px] justify-end">
<button className="material-symbols-outlined text-white/40 hover:text-[#d095ff] transition-all">mic</button>
<button className="material-symbols-outlined text-white/40 hover:text-[#d095ff] transition-all">queue_music</button>
<button className="material-symbols-outlined text-[#d095ff] scale-110">devices</button>
<div className="flex items-center gap-2 w-24">
<span className="material-symbols-outlined text-white/40 text-sm">volume_up</span>
<div className="flex-grow h-1 bg-white/10 rounded-full overflow-hidden">
<div className="h-full w-[70%] bg-white/60"></div>
</div>
</div>
<button className="material-symbols-outlined text-white/40 hover:text-white transition-all">open_in_full</button>
</div>
</footer>

    </div>
  );
}
