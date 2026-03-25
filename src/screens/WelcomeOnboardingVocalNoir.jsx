import React from 'react';
import { Link } from 'react-router-dom';
import './WelcomeOnboardingVocalNoir.css';

export default function WelcomeOnboardingVocalNoir() {
  return (
    <div className="WelcomeOnboardingVocalNoir-screen w-full h-full">
      

<header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-8 md:px-12 bg-transparent">
<div className="flex items-center gap-2">
<span className="text-2xl font-bold italic tracking-tight font-headline text-white">Sonic Gallery</span>
</div>
<div className="flex items-center gap-6">
<button className="text-white/60 hover:text-secondary transition-colors duration-300 transform active:scale-95">
<span className="material-symbols-outlined text-2xl" data-icon="info">info</span>
</button>
</div>
</header>

<main className="relative h-screen w-full flex items-center justify-center overflow-hidden">

<div className="absolute inset-0 z-0">
<img alt="Atmospheric dark room with spotlight on vintage microphone" className="w-full h-full object-cover filter brightness-[0.35] contrast-[1.1] grayscale-[0.2]" data-alt="Moody cinematic spotlight on a classic microphone in a dark room" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAK7I8CcDfA8Lo-a0KWvTy_bybqQn1PpZDi93XRV2T9PGBS8o89e7aGKZyVIpSCnyeM5s2N1OAN-nB8AHT5M12K78MetJitGDbnCTN8sB42M_gWgsG7prPxmJSa7io9r3HCMNM51TorQlrnBZPIXwXMIUpsVLOdw8zuFLWpZBs2ymh5vLbafjtBluXbmpOSPzapocv17H0NdzsP_8SnTlQj4bnP2hXFNojjV9iTTQGwzhGaptPsPdgMf1QsBnB6-blZxu1lEVsF668"/>

<div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40"></div>
<div className="absolute inset-0 bg-noise pointer-events-none"></div>

<div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
<div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-tertiary/10 rounded-full blur-[120px]"></div>
</div>

<div className="relative z-10 w-full max-w-4xl px-6 text-center">
<div className="space-y-4 md:space-y-6">

<span className="inline-block text-secondary font-label text-[10px] md:text-xs uppercase tracking-[0.4em] font-semibold opacity-80 mb-2">
                    Vocal Noir Experience
                </span>

<h1 className="font-headline text-6xl md:text-8xl lg:text-[10rem] font-bold leading-[0.9] tracking-tighter text-white text-glow">
                    Welcome to <br/>
<span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-primary to-primary-dim">the Gallery.</span>
</h1>

<p className="max-w-lg mx-auto text-on-surface-variant font-body text-base md:text-lg lg:text-xl leading-relaxed opacity-90 mt-8">
                    A curated space for the shadows of contemporary sound. Your sonic journey begins here.
                </p>

<div className="mt-12 md:mt-20 flex flex-col items-center gap-6">

<button className="group relative px-12 py-5 bg-primary text-on-primary-fixed font-headline font-bold text-lg md:text-xl rounded-full transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(208,149,255,0.3)] hover:shadow-[0_0_60px_rgba(208,149,255,0.5)]">
<span className="relative z-10">ENTER THE GALLERY</span>

<div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
</button>

<Link  className="font-label text-sm uppercase tracking-widest text-white/50 hover:text-white transition-all duration-300 group flex items-center gap-2"  to="/home" onClick={() => localStorage.setItem('user', 'true')}>
                        Explore as Guest
                        <span className="material-symbols-outlined text-sm transform transition-transform group-hover:translate-x-1" data-icon="arrow_forward">arrow_forward</span>
</Link>
</div>
</div>
</div>

<div className="absolute bottom-12 left-12 hidden md:block border-l border-white/10 pl-6 py-2">
<div className="text-[10px] text-white/30 font-label uppercase tracking-widest mb-1">Current Exhibition</div>
<div className="text-sm font-headline font-medium text-white/80">Neon Echoes &amp; Dusty Vinyl</div>
</div>
<div className="absolute bottom-12 right-12 hidden md:flex items-center gap-4">
<div className="w-12 h-[1px] bg-white/10"></div>
<div className="text-[10px] text-white/30 font-label uppercase tracking-widest">Est. 2024</div>
</div>
</main>



    </div>
  );
}
