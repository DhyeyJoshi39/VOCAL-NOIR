import React from 'react';
import { Link } from 'react-router-dom';
import './LikedSongsVocalNoir.css';

export default function LikedSongsVocalNoir() {
  return (
    <div className="LikedSongsVocalNoir-screen w-full h-full">
      

<nav className="h-screen w-72 fixed left-0 top-0 bg-neutral-900/60 backdrop-blur-3xl flex flex-col p-8 gap-y-6 z-50 shadow-[0_0_40px_rgba(208,149,255,0.06)] no-border bg-neutral-900/40 font-['Space_Grotesk'] tracking-tight">
<div className="mb-4">
<span className="text-3xl font-bold tracking-tighter text-white uppercase">Vocal Noir</span>
<p className="text-xs text-on-surface-variant opacity-60">The Sonic Gallery</p>
</div>
<div className="space-y-4">
<Link  className="flex items-center gap-4 text-neutral-500 hover:text-neutral-200 hover:bg-white/5 transition-colors duration-300 p-2 rounded-lg"  to="/home" >
<span className="material-symbols-outlined">home</span>
<span>Home</span>
</Link>
<Link  className="flex items-center gap-4 text-neutral-500 hover:text-neutral-200 hover:bg-white/5 transition-colors duration-300 p-2 rounded-lg"  to="/search" >
<span className="material-symbols-outlined">search</span>
<span>Search</span>
</Link>
<Link  className="flex items-center gap-4 text-neutral-500 hover:text-neutral-200 hover:bg-white/5 transition-colors duration-300 p-2 rounded-lg"  to="/liked-songs" >
<span className="material-symbols-outlined">library_music</span>
<span>Library</span>
</Link>
<Link  className="flex items-center gap-4 text-white font-bold scale-105 transition-transform p-2 rounded-lg bg-white/5"  to="/liked-songs" >
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
<span>Liked Songs</span>
</Link>
<Link  className="flex items-center gap-4 text-neutral-500 hover:text-neutral-200 hover:bg-white/5 transition-colors duration-300 p-2 rounded-lg"  to="/home" >
<span className="material-symbols-outlined">play_circle</span>
<span>Now Playing</span>
</Link>
<Link  className="flex items-center gap-4 text-neutral-500 hover:text-neutral-200 hover:bg-white/5 transition-colors duration-300 p-2 rounded-lg"  to="/home" >
<span className="material-symbols-outlined">queue_music</span>
<span>Queue</span>
</Link>
</div>
<div className="mt-auto pt-8">
<div className="flex items-center gap-3">
<img alt="User Profile" className="w-10 h-10 rounded-full object-cover grayscale brightness-75" data-alt="Close up portrait of a male user" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEQzMfx4t2iTk3Qn5NGGfQoQU4E4w-_AuCYEhk0zBTi3eNa53qshI3N6YG3z77o6PHIzEqfvpnP8UeYAU0yb5TnpsbtUITDPqo_yBaTEtky6zUlVEJm0xyPai77-n1y_ZCtUAMVnYC4UYYhJu7BV6LqpUE8UMYl5zTxSqs8kOX-bAnDvi-qpqHoST6poJhEoDuOdfgQuSa4OWmB33bYSsGqmGXrr-FXdvk6ZcFmvpEMvIR3AAfJ9RTnt1JlubvkeZ5_6gUIXymLbw"/>
<div className="flex flex-col">
<span className="text-sm font-bold text-white">Julian Vane</span>
<span className="text-[10px] uppercase tracking-widest text-primary">Premium Member</span>
</div>
</div>
</div>
</nav>

<main className="ml-72 min-h-screen pb-32">

<header className="fixed top-0 right-0 w-[calc(100%-18rem)] z-40 flex justify-between items-center h-20 px-12 bg-transparent font-['Space_Grotesk'] font-medium no-border">
<div className="flex items-center gap-4">
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container hover:opacity-80 transition-opacity">
<span className="material-symbols-outlined text-white">chevron_left</span>
</button>
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container hover:opacity-80 transition-opacity">
<span className="material-symbols-outlined text-white">chevron_right</span>
</button>
</div>
<div className="flex items-center gap-6">
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
<input className="bg-surface-container-high border-none rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:ring-1 focus:ring-primary font-body" placeholder="Search in Liked Songs" type="text"/>
</div>
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-white cursor-pointer hover:opacity-80 transition-opacity">notifications</span>
<span className="material-symbols-outlined text-white cursor-pointer hover:opacity-80 transition-opacity">settings</span>
</div>
</div>
</header>

<section className="pt-32 px-12 pb-12 bg-gradient-to-b from-primary/10 to-transparent relative overflow-hidden">
<div className="flex items-end gap-10 relative z-10">
<div className="w-64 h-64 bg-gradient-to-br from-primary to-tertiary-dim rounded-xl shadow-2xl flex items-center justify-center overflow-hidden relative group">
<img alt="Liked Songs Art" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60" data-alt="Abstract vibrant purple artistic representation of a heart" src="https://lh3.googleusercontent.com/aida-public/AB6AXuChro0_Ela719p_S4APq6vhNFFV8Tfr0kpb_EZlIqw-JNhcYNzXKJYV3Rb6KxfBuOW4JqAvOOqZ2skLEZ14LjgxwV1MUF47SBjYgnX9ARGPWamihDtMMBLs42jWib25iyCVmSv5zE1ysAWCAv1c1JQe7G2_AX6EERHUPUeMBiWzxOXltzLe4EoB-p7pDFm8JiButY-rlNIigU_QHDUPTFO_v5qYzWiCIAOn8CFlIaMBT4yq5tkPqR4agddPkkEpydGY_j6kWiw7XTc"/>
<span className="material-symbols-outlined text-white text-[120px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
</div>
<div className="flex flex-col gap-2">
<span className="font-headline font-bold uppercase tracking-widest text-primary text-sm">Playlist</span>
<h1 className="font-headline text-8xl font-black text-white -ml-1 tracking-tighter">Liked Songs</h1>
<div className="flex items-center gap-2 mt-4 font-body text-sm text-on-surface-variant">
<img alt="User Profile" className="w-6 h-6 rounded-full object-cover" data-alt="User profile thumbnail" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAf33bQTmWgVhrnstbofUQVSprshfEgZ0AirIz6K3gKqL9Kd5qUZrAa4VZgLfjyeh8lJCeH3YRfKRAhoOULJunuo9UEsto2eqoHF7JWA4gYUPQoFS4B9scSRtDMUAN6SwnGLDBRgPBXmy7jje4onQw8DqVrsdpLyqivdWxKQZHwse26mSBmDC_w_ySHW441m1aYuzDR8E0IiCnFyodjYCOrNiJyX8y9PR5hHDfVMCCjP5ncWNjy9qRUbw_PKU547LMvEqADSSGEGQ"/>
<span className="text-white font-bold">Julian Vane</span>
<span className="mx-1">•</span>
<span>428 songs</span>
<span className="mx-1">•</span>
<span className="opacity-60">24 hr 12 min</span>
</div>
</div>
</div>

<div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
</section>

<section className="px-12 py-8 flex items-center gap-8">
<button className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-[0_0_20px_rgba(208,149,255,0.4)]">
<span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
</button>
<button className="flex items-center gap-2 font-headline font-bold uppercase tracking-widest text-on-surface hover:text-primary transition-colors">
<span className="material-symbols-outlined">shuffle</span>
<span>Shuffle</span>
</button>
<button className="w-12 h-12 rounded-full flex items-center justify-center border border-white/10 hover:bg-white/5 transition-colors">
<span className="material-symbols-outlined text-white">more_horiz</span>
</button>
</section>

<section className="px-12 mt-4">
<div className="grid grid-cols-[48px_1fr_1fr_1fr_120px] gap-4 px-4 py-2 text-on-surface-variant font-headline font-bold uppercase tracking-widest text-[10px] border-b border-white/5">
<span>#</span>
<span>Title</span>
<span>Album</span>
<span>Date Added</span>
<span className="text-right"><span className="material-symbols-outlined text-sm">schedule</span></span>
</div>
<div className="mt-4 space-y-1">

<div className="grid grid-cols-[48px_1fr_1fr_1fr_120px] gap-4 px-4 py-3 items-center group hover:bg-white/5 transition-colors rounded-lg cursor-pointer">
<span className="text-on-surface-variant font-body text-sm group-hover:hidden">1</span>
<span className="material-symbols-outlined text-primary text-sm hidden group-hover:block">play_arrow</span>
<div className="flex items-center gap-4">
<img alt="Album Art" className="w-12 h-12 rounded-lg object-cover" data-alt="Cover art with neon geometric patterns" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAESXTWKM4jboNHDWdCM1HX__1ZxKJBblxnKgR8V9BoN51c67A2XSx7vG4VtoP5A4CMCfwQGgVS69znt4hdBt0WlTmIxFbEA-6GjWEsOKJdYAKjhVoxuuYAK-zy9QiwRJHheXjbFpUmfiXzxRrOvfxlyuVRRzu3s96q_5rEJ1Resd5UxxBBOVa8abHbMQh_LrNDl0qLeRL0DjK66MaYDqt_B0kWhrnAhCs7kZhKJtrWenWW_ZiRAvet279n3306abm0NFFut4-AwKo"/>
<div className="flex flex-col">
<span className="text-white font-bold font-headline tracking-tight">Midnight City Dreams</span>
<span className="text-xs text-on-surface-variant group-hover:text-white transition-colors">Neon Horizon</span>
</div>
</div>
<span className="text-sm text-on-surface-variant group-hover:text-white transition-colors font-body">Cyberpunk Anthology</span>
<span className="text-sm text-on-surface-variant font-body">2 days ago</span>
<div className="flex items-center justify-end gap-6">
<span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
<span className="text-sm text-on-surface-variant font-body">3:42</span>
</div>
</div>

<div className="grid grid-cols-[48px_1fr_1fr_1fr_120px] gap-4 px-4 py-3 items-center group hover:bg-white/5 transition-colors rounded-lg cursor-pointer">
<span className="text-on-surface-variant font-body text-sm group-hover:hidden">2</span>
<span className="material-symbols-outlined text-primary text-sm hidden group-hover:block">play_arrow</span>
<div className="flex items-center gap-4">
<img alt="Album Art" className="w-12 h-12 rounded-lg object-cover" data-alt="Album cover with dark forest and pink moon" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeTICZQj3SECIHAnPsSz809qx16BVjidILHYwLkvf1R3YDOB6i1O9i6ApFIEaM8nbSyq_wRi4A6cNggqvlvMaee5frZJBwoOxzCgzBbzqp_HstGKODzf7ScH68l1WuHpdm9-HuhItXgvYv_PnkKhjapESnQ9l74ICxMfYh6g852mFjpssmTzkJs5-N0mT-a_frXM4kSV4wgLyUSSBBhHIxcnOJr_3HBOqdfzTA5NNRQX4ztrH8Bb-PZ1f6lKI_CfhDFK5IVhVxhM0"/>
<div className="flex flex-col">
<span className="text-white font-bold font-headline tracking-tight">Ethereal Echoes</span>
<span className="text-xs text-on-surface-variant group-hover:text-white transition-colors">The Void Collective</span>
</div>
</div>
<span className="text-sm text-on-surface-variant group-hover:text-white transition-colors font-body">Silent Space</span>
<span className="text-sm text-on-surface-variant font-body">1 week ago</span>
<div className="flex items-center justify-end gap-6">
<span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
<span className="text-sm text-on-surface-variant font-body">5:12</span>
</div>
</div>

<div className="grid grid-cols-[48px_1fr_1fr_1fr_120px] gap-4 px-4 py-3 items-center group hover:bg-white/5 transition-colors rounded-lg cursor-pointer">
<span className="text-on-surface-variant font-body text-sm group-hover:hidden">3</span>
<span className="material-symbols-outlined text-primary text-sm hidden group-hover:block">play_arrow</span>
<div className="flex items-center gap-4">
<img alt="Album Art" className="w-12 h-12 rounded-lg object-cover" data-alt="Album cover with minimalist black and white architecture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmRA_VJiXHSl5J0ZaBH2GEE0vV6hrfg4jMbgR6t-iv8FqGqGzuhgK_CPF2yvXC22rDb0MNht0x8_jwpI11isEhCALs3Ec719qIbakkHhLghtWAoNPEUH_XMjxCeb4fKOvz-yZ9U3ywxmzGUcA2WugA7e0BEUiPZdfvTLKBMoyUtl9dichK11L-Nvf8avqoaieGGsKuMwNbh_YmqrEbIHU_8cZ4jOCzdpNaoEW3YixUFPmEYotjV7Q_Jwtb4v5prysNKzc4HcZgGcE"/>
<div className="flex flex-col">
<span className="text-white font-bold font-headline tracking-tight">Brutalist Rhythm</span>
<span className="text-xs text-on-surface-variant group-hover:text-white transition-colors">Form &amp; Function</span>
</div>
</div>
<span className="text-sm text-on-surface-variant group-hover:text-white transition-colors font-body">Structural Integrity</span>
<span className="text-sm text-on-surface-variant font-body">Oct 12, 2023</span>
<div className="flex items-center justify-end gap-6">
<span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
<span className="text-sm text-on-surface-variant font-body">2:58</span>
</div>
</div>

<div className="grid grid-cols-[48px_1fr_1fr_1fr_120px] gap-4 px-4 py-3 items-center group hover:bg-white/5 transition-colors rounded-lg cursor-pointer">
<span className="text-on-surface-variant font-body text-sm group-hover:hidden">4</span>
<span className="material-symbols-outlined text-primary text-sm hidden group-hover:block">play_arrow</span>
<div className="flex items-center gap-4">
<img alt="Album Art" className="w-12 h-12 rounded-lg object-cover" data-alt="Artistic splash of purple and cyan ink" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsGVdeTBD2Sit5mwElEpKIeUAQPaR3lvXezEP8sNILkui3RgcsK3iau1395lUQFnqQptxcGR2JikpOUkHrtE1JHcxRM-WsQVGE7Z6pfq9azFk2getxbqLrqdWC88flBibjQsf-WfJufhXc81XfR5l6f-v5nh_MuHygeUuc3avwMIe6rVOwXKotGvYlBEF33nbDavJUk_UGPy9MiscaDSsWHsNQYvt0ZMK1lr2nyVFSJRNmSLa8yGOgDcfozhknF5WnKO-dRaAy3C4"/>
<div className="flex flex-col">
<span className="text-white font-bold font-headline tracking-tight">Velvet Distortion</span>
<span className="text-xs text-on-surface-variant group-hover:text-white transition-colors">Static Souls</span>
</div>
</div>
<span className="text-sm text-on-surface-variant group-hover:text-white transition-colors font-body">Analog Dreams</span>
<span className="text-sm text-on-surface-variant font-body">Oct 05, 2023</span>
<div className="flex items-center justify-end gap-6">
<span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
<span className="text-sm text-on-surface-variant font-body">4:21</span>
</div>
</div>

<div className="grid grid-cols-[48px_1fr_1fr_1fr_120px] gap-4 px-4 py-3 items-center group hover:bg-white/5 transition-colors rounded-lg cursor-pointer">
<span className="text-on-surface-variant font-body text-sm group-hover:hidden">5</span>
<span className="material-symbols-outlined text-primary text-sm hidden group-hover:block">play_arrow</span>
<div className="flex items-center gap-4">
<img alt="Album Art" className="w-12 h-12 rounded-lg object-cover" data-alt="Vibrant colorful musical notes in 3d" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4PVdPJbWMQZeiX6iyljNIP7ydqjw7-LOKl9XMLDAfFwLyX3qGimAmwUk_yp5Y2I8CEeP3ckyq6uB6GWlMgsARSfyy2jxfi1J2AvHerdpsmxLz9Wu2ujW83zwlDoGB1E36Y9rTTM-5Yo78rbasLVGGdZI-dvu9nN0uva1lqMKQkrzGX2PCltJfVyk1WYBpHUbswygTin--g4NNOfKhwKIP8v8qqN6lEvk3Ghmpf1RUSqUn1dMbPjF-4N27pptW-Xz7JDwz-NAKbVI"/>
<div className="flex flex-col">
<span className="text-white font-bold font-headline tracking-tight">Chromatic Bliss</span>
<span className="text-xs text-on-surface-variant group-hover:text-white transition-colors">Prism Theory</span>
</div>
</div>
<span className="text-sm text-on-surface-variant group-hover:text-white transition-colors font-body">Visible Light</span>
<span className="text-sm text-on-surface-variant font-body">Sep 28, 2023</span>
<div className="flex items-center justify-end gap-6">
<span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
<span className="text-sm text-on-surface-variant font-body">3:15</span>
</div>
</div>
</div>
</section>
</main>



    </div>
  );
}
