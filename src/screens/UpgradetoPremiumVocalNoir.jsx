import React from 'react';
import { Link } from 'react-router-dom';
import './UpgradetoPremiumVocalNoir.css';

export default function UpgradetoPremiumVocalNoir() {
  return (
    <div className="UpgradetoPremiumVocalNoir-screen w-full h-full">
      

<header className="fixed top-0 w-full z-50 flex justify-between items-center px-8 h-20 bg-[#0e0e0e]/80 backdrop-blur-xl no-border bg-gradient-to-b from-[#0e0e0e] to-transparent shadow-[0_20px_40px_rgba(208,149,255,0.06)]">
<div className="flex items-center gap-2">
<span className="text-3xl font-black text-[#d095ff] uppercase italic font-headline">Vocal Noir</span>
</div>
<div className="hidden md:flex items-center gap-8 font-headline font-bold text-sm tracking-widest uppercase">
<Link  className="text-[#d095ff] hover:text-[#00f4fe] transition-colors duration-300"  to="/home" >Premium</Link>
<Link  className="text-white/60 hover:text-[#00f4fe] transition-colors duration-300"  to="/home" >Support</Link>
<Link  className="text-white/60 hover:text-[#00f4fe] transition-colors duration-300"  to="/home" >Download</Link>
</div>
<div className="flex items-center gap-4">
<button className="material-symbols-outlined text-[#d095ff] scale-95 active:opacity-80 transition-transform" data-icon="notifications">notifications</button>
<button className="material-symbols-outlined text-[#d095ff] scale-95 active:opacity-80 transition-transform" data-icon="account_circle">account_circle</button>
</div>
</header>
<main className="pt-32 pb-24 px-6 md:px-12 lg:px-24 poster-gradient relative overflow-hidden">

<section className="relative z-10 mb-20">
<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
<div className="max-w-4xl">
<span className="text-secondary font-headline font-bold tracking-widest uppercase text-sm mb-4 block">Limited Time Offer</span>
<h1 className="text-7xl md:text-9xl font-headline font-black tracking-tighter leading-[0.85] text-white uppercase italic">
            Pure <br/> <span className="text-primary">Sonic</span> <br/> Mastery.
          </h1>
<p className="mt-8 text-xl text-on-surface-variant max-w-xl font-light">
            Elevate your auditory experience with Master audio quality, ad-free listening, and offline freedom.
          </p>
</div>
<div className="flex flex-col gap-4">
<button className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-10 py-5 rounded-xl font-headline font-black text-xl uppercase italic tracking-tight hover:scale-105 transition-transform sonic-shadow">
            Get 3 Months Free
          </button>
<span className="text-xs text-white/40 text-center uppercase tracking-widest">Only \$10.99/month after. Cancel anytime.</span>
</div>
</div>
</section>

<section className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-24">

<div className="md:col-span-4 glass-effect p-8 rounded-xl border border-white/5 flex flex-col justify-between">
<div>
<h3 className="text-2xl font-headline font-bold mb-8">Free</h3>
<ul className="space-y-6">
<li className="flex items-center gap-3 text-white/60">
<span className="material-symbols-outlined text-sm" data-icon="check_circle">check_circle</span>
<span className="text-sm">Standard Audio (160kbps)</span>
</li>
<li className="flex items-center gap-3 text-white/60">
<span className="material-symbols-outlined text-sm" data-icon="check_circle">check_circle</span>
<span className="text-sm">Shuffle Play Only</span>
</li>
<li className="flex items-center gap-3 text-white/20">
<span className="material-symbols-outlined text-sm" data-icon="block">block</span>
<span className="text-sm line-through">Offline Listening</span>
</li>
<li className="flex items-center gap-3 text-white/20">
<span className="material-symbols-outlined text-sm" data-icon="block">block</span>
<span className="text-sm line-through">Ad-free Experience</span>
</li>
</ul>
</div>
<button className="mt-12 w-full py-4 border border-white/10 rounded-xl font-bold uppercase tracking-widest text-xs text-white/40 hover:bg-white/5 transition-colors">
          Current Plan
        </button>
</div>

<div className="md:col-span-8 glass-effect p-1 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl sonic-shadow">
<div className="bg-surface-container-high h-full w-full rounded-[10px] p-8 md:p-12 relative overflow-hidden">
<div className="absolute top-0 right-0 p-8">
<span className="bg-primary text-on-primary text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full">Recommended</span>
</div>
<div className="grid md:grid-cols-2 gap-12">
<div>
<h3 className="text-4xl font-headline font-black mb-2 text-white italic uppercase">Premium</h3>
<p className="text-primary text-sm font-bold uppercase tracking-widest mb-8">Professional Grade</p>
<ul className="space-y-6">
<li className="flex items-center gap-4">
<span className="bg-primary/10 p-2 rounded-lg">
<span className="material-symbols-outlined text-primary" data-icon="high_quality">high_quality</span>
</span>
<div>
<span className="block text-white font-bold text-sm">Master Quality</span>
<span className="block text-white/40 text-[10px] uppercase">Lossless FLAC up to 24-bit/192kHz</span>
</div>
</li>
<li className="flex items-center gap-4">
<span className="bg-secondary/10 p-2 rounded-lg">
<span className="material-symbols-outlined text-secondary" data-icon="no_ad">ad_off</span>
</span>
<div>
<span className="block text-white font-bold text-sm">Ad-Free</span>
<span className="block text-white/40 text-[10px] uppercase">Uninterrupted immersion</span>
</div>
</li>
<li className="flex items-center gap-4">
<span className="bg-tertiary/10 p-2 rounded-lg">
<span className="material-symbols-outlined text-tertiary" data-icon="download_for_offline">download_for_offline</span>
</span>
<div>
<span className="block text-white font-bold text-sm">Offline Downloads</span>
<span className="block text-white/40 text-[10px] uppercase">Listen anywhere, anytime</span>
</div>
</li>
</ul>
</div>
<div className="flex flex-col justify-end gap-8 border-t md:border-t-0 md:border-l border-white/5 pt-8 md:pt-0 md:pl-12">
<div className="space-y-2">
<h4 className="text-white/40 text-[10px] uppercase font-bold tracking-widest">Secure Checkout</h4>
<div className="flex flex-col gap-3">
<label className="flex items-center justify-between p-4 glass-effect border border-white/5 rounded-xl cursor-pointer hover:bg-white/5 transition-all group">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-white/40 group-hover:text-primary transition-colors" data-icon="credit_card">credit_card</span>
<span className="text-sm font-medium">Credit Card</span>
</div>
<input checked="" className="text-primary bg-transparent border-white/20 focus:ring-primary" name="payment" type="radio"/>
</label>
<label className="flex items-center justify-between p-4 glass-effect border border-white/5 rounded-xl cursor-pointer hover:bg-white/5 transition-all group">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-white/40 group-hover:text-secondary transition-colors" data-icon="account_balance_wallet">account_balance_wallet</span>
<span className="text-sm font-medium">Apple Pay</span>
</div>
<input className="text-primary bg-transparent border-white/20 focus:ring-primary" name="payment" type="radio"/>
</label>
<label className="flex items-center justify-between p-4 glass-effect border border-white/5 rounded-xl cursor-pointer hover:bg-white/5 transition-all group">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-white/40 group-hover:text-tertiary transition-colors" data-icon="payments">payments</span>
<span className="text-sm font-medium">PayPal</span>
</div>
<input className="text-primary bg-transparent border-white/20 focus:ring-primary" name="payment" type="radio"/>
</label>
</div>
</div>
<button className="w-full py-5 bg-white text-surface font-black uppercase italic text-lg rounded-xl hover:scale-[1.02] transition-transform">
                Start Trial
              </button>
</div>
</div>
</div>
</div>
</section>

<div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 blur-[120px] rounded-full"></div>
<div className="absolute top-1/2 -left-48 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full"></div>

<footer className="mt-20 flex flex-col md:flex-row justify-between items-center opacity-40 text-[10px] uppercase tracking-[0.3em] font-bold">
<div className="flex gap-8 mb-4 md:mb-0">
<Link  className="hover:text-primary transition-colors"  to="/home" >Terms of Service</Link>
<Link  className="hover:text-primary transition-colors"  to="/home" >Privacy Policy</Link>
</div>
<div>© 2024 Vocal Noir Audio Collective</div>
</footer>
</main>

<aside className="hidden lg:flex fixed right-0 top-0 h-full w-72 z-40 flex-col border-l border-white/5 p-6 bg-[#0e0e0e]/40 backdrop-blur-md tonal layering surface-container-lowest flat">
<div className="mb-8">
<h4 className="font-['Inter'] text-xs uppercase tracking-widest text-[#00f4fe] mb-1">Social</h4>
<p className="text-white/30 text-[10px] uppercase tracking-widest">Community</p>
</div>
<div className="space-y-6">
<div className="flex items-center justify-between group cursor-pointer text-[#00f4fe]">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined" data-icon="group">group</span>
<span className="font-['Inter'] text-xs uppercase tracking-widest">Friend Activity</span>
</div>
</div>
<div className="flex items-center justify-between group cursor-pointer text-white/30 hover:text-white transition-opacity">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined" data-icon="sensors">sensors</span>
<span className="font-['Inter'] text-xs uppercase tracking-widest">Live Sessions</span>
</div>
<span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
</div>
<div className="flex items-center justify-between group cursor-pointer text-white/30 hover:text-white transition-opacity">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined" data-icon="hub">hub</span>
<span className="font-['Inter'] text-xs uppercase tracking-widest">Groups</span>
</div>
</div>
</div>
<div className="mt-auto">
<div className="glass-effect p-4 rounded-xl border border-white/5">
<p className="text-white font-bold text-xs mb-2">Connect Spotify</p>
<p className="text-white/40 text-[10px] leading-relaxed mb-4">Sync your existing library and find friends instantly.</p>
<button className="w-full py-2 bg-[#1DB954] text-white text-[10px] font-black uppercase rounded-full">Connect Now</button>
</div>
</div>
</aside>

<nav className="fixed bottom-0 w-full h-24 z-50 flex justify-between items-center px-12 bg-[#0e0e0e]/70 backdrop-blur-[30px] no-line bg-surface-container-high shadow-[0_-10px_40px_rgba(208,149,255,0.1)]">
<div className="flex items-center gap-6">
<div className="w-14 h-14 bg-surface-container-highest rounded-lg overflow-hidden flex-shrink-0">
<img alt="Now Playing Album Art" className="w-full h-full object-cover" data-alt="Abstract dark purple and neon blue sonic waves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwT_9vnI2BGJ-GvxrAqCT74IIxE7Zf-23GXW_yE4A9u-yt4kMuQi4a5g4NdkxiPLvCZZJicj0LcDI3u4rRgwtT4F1tyBiDsdZrdYIJD5EYJtJMsMxESWm5IgqeDEeQw6GqrVz4aaXKxGYTr4SK3LzbXGC2VoLOjPzJnv5uwQ0xaG4xXxAI43aqxcTft9Y8yZdEuSZHLqLy1YdsqHfMvvNNyK3ALCS6vSkeh_u8tNtm5rrxoWmS_bnGmZK8nL4EtpL8Bb4navJUvEs"/>
</div>
<div>
<p className="text-white font-bold text-sm">Sonic Gallery Preview</p>
<p className="text-white/40 text-[10px] uppercase font-bold tracking-widest">Vocal Noir Master</p>
</div>
</div>
<div className="flex flex-col items-center gap-2">
<div className="flex items-center gap-8">
<button className="material-symbols-outlined text-white/50 hover:text-[#ff6b98] transition-all" data-icon="shuffle">shuffle</button>
<button className="material-symbols-outlined text-white/50 hover:text-[#ff6b98] transition-all" data-icon="skip_previous">skip_previous</button>
<button className="material-symbols-outlined text-[#d095ff] scale-125 hover:scale-150 transition-all" data-icon="play_circle" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</button>
<button className="material-symbols-outlined text-white/50 hover:text-[#ff6b98] transition-all" data-icon="skip_next">skip_next</button>
<button className="material-symbols-outlined text-white/50 hover:text-[#ff6b98] transition-all" data-icon="repeat">repeat</button>
</div>
<div className="w-[400px] h-1 bg-white/5 rounded-full relative overflow-hidden">
<div className="absolute left-0 top-0 h-full w-1/3 bg-primary"></div>
</div>
</div>
<div className="flex items-center gap-6">
<button className="flex flex-col items-center gap-1 text-white/50 hover:text-[#ff6b98] transition-all group">
<span className="material-symbols-outlined" data-icon="devices">devices</span>
<span className="font-['Inter'] text-[10px] font-bold uppercase">Devices</span>
</button>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-white/50" data-icon="volume_up">volume_up</span>
<div className="w-24 h-1 bg-white/5 rounded-full">
<div className="h-full w-3/4 bg-white/20"></div>
</div>
</div>
</div>
</nav>

    </div>
  );
}
