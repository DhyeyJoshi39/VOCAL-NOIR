import React from 'react';
import { Link } from 'react-router-dom';
import './LogInVocalNoir.css';

export default function LogInVocalNoir() {
  return (
    <div className="LogInVocalNoir-screen w-full h-full">
      
<main className="flex min-h-screen w-full">

<section className="hidden lg:flex lg:w-3/5 xl:w-2/3 relative items-end p-20 overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
<div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background z-10"></div>

<img alt="Vocal Noir Background" className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 contrast-125" data-alt="Moody cinematic musician in dark studio with purple neon accents" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqVzdAa4Rb8ODsaVLWicfFeweCrctHGiGjLl4BU1vezEWHJcT0j4-0spkWqynTc4PCsh-gDtbGaB3DnfrlZvHinYL2nFhJmiB7zic21fmYsY94ndS8lwysrefzV5AMsQMvgqzx9kuHArv4wLn2UfHZ0MqCBX8xWpDhbJGPUbrtBPFUOLaqdwZ_mepZduv3ZWIPOmsfg5YdRsjsR_8Tx0H3W09UxnVFCXzDbRDZJh2Pb-Oh9Qml6Tuuk4Mcd_e0qMKqGWyjnKMHfnU"/>

<div className="absolute inset-0 opacity-40 mix-blend-screen bg-[radial-gradient(circle_at_30%_50%,_rgba(208,149,255,0.4)_0%,_transparent_50%)]"></div>
<div className="relative z-20 max-w-2xl">
<span className="font-label text-primary tracking-[0.4em] uppercase text-[0.6875rem] mb-4 block">Sonic Gallery Presents</span>
<h1 className="font-headline text-8xl xl:text-9xl font-bold tracking-tighter text-white uppercase leading-[0.85] text-glow">
                    VOCAL<br/>NOIR
                </h1>
<p className="mt-8 font-body text-on-surface-variant text-lg max-w-md leading-relaxed border-l-2 border-primary/30 pl-6">
                    Archiving the shadows of contemporary sound. Step into the editorial experience of music curation.
                </p>
</div>
</section>

<section className="w-full lg:w-2/5 xl:w-1/3 flex flex-col justify-center items-center px-8 sm:px-12 md:px-20 bg-surface relative z-30">

<div className="lg:hidden mb-12 text-center">
<h1 className="font-headline text-5xl font-bold tracking-tighter text-white uppercase mb-2">VOCAL NOIR</h1>
<div className="h-1 w-12 bg-primary mx-auto"></div>
</div>
<div className="w-full max-w-sm">
<div className="mb-10 text-center lg:text-left">
<h2 className="font-headline text-3xl font-bold tracking-tight text-white mb-2">Welcome Back</h2>
<p className="font-body text-on-surface-variant text-sm">Enter your credentials to access the gallery.</p>
</div>
<form className="space-y-6">

<div className="space-y-1.5">
<label className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-medium" htmlFor="email">Email Address</label>
<div className="relative">
<input className="w-full bg-surface-container-high border-none text-on-surface rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-on-surface-variant/30 text-sm" id="email" placeholder="name@vocalnoir.com" type="email"/>
</div>
</div>

<div className="space-y-1.5">
<div className="flex justify-between items-center">
<label className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-medium" htmlFor="password">Password</label>
<Link  className="font-label text-[0.6875rem] uppercase tracking-widest text-primary hover:text-primary-dim transition-colors"  to="/home" >Forgot Password?</Link>
</div>
<div className="relative">
<input className="w-full bg-surface-container-high border-none text-on-surface rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-on-surface-variant/30 text-sm" id="password" placeholder="••••••••" type="password"/>
</div>
</div>

<button className="w-full bg-primary hover:bg-primary-container text-on-primary font-headline font-bold py-5 rounded-full transition-all sonic-glow active:scale-[0.98] uppercase tracking-widest text-sm mt-4" type="submit">
                        LOG IN
                    </button>
</form>
<div className="relative my-10">
<div className="absolute inset-0 flex items-center"><div className="w-full border-t border-outline-variant/30"></div></div>
<div className="relative flex justify-center text-[10px] uppercase tracking-[0.3em] font-label"><span className="bg-surface px-4 text-on-surface-variant">Or continue with</span></div>
</div>

<div className="space-y-4">
<button className="w-full flex items-center justify-center gap-3 bg-transparent border border-outline-variant/50 hover:bg-surface-container-high text-white font-body py-4 rounded-full transition-all text-sm group">
<span className="material-symbols-outlined text-xl group-hover:text-secondary transition-colors" data-icon="brand_apple">ios</span>
<span>Continue with Apple</span>
</button>
<button className="w-full flex items-center justify-center gap-3 bg-transparent border border-outline-variant/50 hover:bg-surface-container-high text-white font-body py-4 rounded-full transition-all text-sm group">
<span className="material-symbols-outlined text-xl group-hover:text-secondary transition-colors" data-icon="google">google</span>
<span>Continue with Google</span>
</button>
</div>
</div>

<footer className="absolute bottom-10 left-0 w-full px-8 md:px-20 flex flex-col sm:flex-row justify-between items-center gap-4">
<p className="font-label text-[0.6875rem] uppercase tracking-widest text-on-surface-variant">
                    New to the gallery? <Link  className="text-white hover:text-primary transition-colors ml-1"  to="/home" >Sign Up</Link>
</p>
<div className="flex gap-6">
<Link  className="font-label text-[0.6875rem] uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"  to="/home" >Terms</Link>
<Link  className="font-label text-[0.6875rem] uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"  to="/home" >Privacy</Link>
</div>
</footer>
</section>
</main>

<header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 lg:px-12 py-8 pointer-events-none">
<div className="flex items-center gap-2 pointer-events-auto">
<span className="material-symbols-outlined text-primary text-3xl" data-icon="album" style={{ fontVariationSettings: "'FILL' 1" }}>album</span>
</div>
<div className="pointer-events-auto">
<button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors text-2xl" data-icon="help_outline">help_outline</button>
</div>
</header>

    </div>
  );
}
