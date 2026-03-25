import React from 'react';
import { Link } from 'react-router-dom';
import './SignUpVocalNoir.css';

export default function SignUpVocalNoir() {
  return (
    <div className="SignUpVocalNoir-screen w-full h-full">
      
<header className="fixed top-0 w-full z-50 bg-[#0e0e0e]/60 backdrop-blur-xl flex justify-between items-center px-6 py-4 w-full">
<div className="text-2xl font-black tracking-tighter text-white uppercase font-headline">
            Vocal Noir
        </div>
<div>
<Link  className="text-white/70 hover:text-purple-300 transition-colors duration-300 font-headline font-bold tracking-tighter"  to="/home" >
                Log In
            </Link>
</div>
</header>
<main className="min-h-screen flex flex-col md:flex-row pt-16 md:pt-0">

<section className="relative w-full md:w-1/2 min-h-[409px] md:min-h-screen bg-sonic-hero flex items-center justify-center p-12 overflow-hidden" data-alt="Close up of high-end studio headphones with vibrant purple neon highlights">
<div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-background/80"></div>
<div className="relative z-10 flex flex-col md:flex-row items-center md:items-end gap-8">
<h1 className="font-headline font-black text-6xl md:text-8xl lg:text-9xl leading-none tracking-tighter uppercase text-white opacity-90 vertical-text hidden md:block">
                    JOIN THE GALLERY
                </h1>
<h1 className="font-headline font-black text-5xl leading-none tracking-tighter uppercase text-white opacity-90 md:hidden text-center">
                    JOIN THE GALLERY
                </h1>
<div className="max-w-md mt-auto">
<p className="font-headline text-xl md:text-2xl font-light text-primary tracking-tight leading-snug">
                        Elevate your listening experience with high-fidelity sound and curated artistry.
                    </p>
<div className="mt-8 h-1 w-24 bg-primary rounded-full"></div>
</div>
</div>
</section>

<section className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-16 lg:p-24 bg-surface-container-low">
<div className="w-full max-w-md space-y-8">
<div className="space-y-2">
<h2 className="font-headline font-black text-4xl tracking-tighter uppercase">Create Your Account</h2>
<p className="text-on-surface-variant font-medium tracking-tight">Step into the future of sonic curation.</p>
</div>
<form className="space-y-5">

<div className="relative group">
<input className="block w-full px-4 pt-6 pb-2 glass-input rounded-lg text-on-background focus:ring-0 peer transition-all duration-200" id="fullname" name="fullname" placeholder=" " required="" type="text"/>
<label className="absolute text-sm font-headline uppercase tracking-widest text-on-surface-variant duration-200 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-primary" htmlFor="fullname">Full Name</label>
</div>

<div className="relative group">
<input className="block w-full px-4 pt-6 pb-2 glass-input rounded-lg text-on-background focus:ring-0 peer transition-all duration-200" id="email" name="email" placeholder=" " required="" type="email"/>
<label className="absolute text-sm font-headline uppercase tracking-widest text-on-surface-variant duration-200 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-primary" htmlFor="email">Email Address</label>
</div>

<div className="relative group">
<input className="block w-full px-4 pt-6 pb-2 glass-input rounded-lg text-on-background focus:ring-0 peer transition-all duration-200" id="password" name="password" placeholder=" " required="" type="password"/>
<label className="absolute text-sm font-headline uppercase tracking-widest text-on-surface-variant duration-200 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-primary" htmlFor="password">Create Password</label>
</div>

<div className="relative group">
<input className="block w-full px-4 pt-6 pb-2 glass-input rounded-lg text-on-background focus:ring-0 peer transition-all duration-200" id="dob" name="dob" placeholder=" " required="" type="date"/>
<label className="absolute text-sm font-headline uppercase tracking-widest text-on-surface-variant duration-200 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-primary" htmlFor="dob">Date of Birth</label>
</div>

<div className="space-y-3 pt-2">
<span className="text-[10px] font-headline uppercase tracking-widest text-on-surface-variant">Identify As</span>
<div className="grid grid-cols-3 gap-3">
<button className="py-2.5 px-2 text-[11px] font-headline font-bold uppercase tracking-tighter border border-outline-variant rounded-lg hover:border-primary hover:text-primary transition-all active:scale-95" type="button">Female</button>
<button className="py-2.5 px-2 text-[11px] font-headline font-bold uppercase tracking-tighter border border-outline-variant rounded-lg hover:border-primary hover:text-primary transition-all active:scale-95" type="button">Male</button>
<button className="py-2.5 px-2 text-[11px] font-headline font-bold uppercase tracking-tighter border border-outline-variant rounded-lg hover:border-primary hover:text-primary transition-all active:scale-95" type="button">Non-Binary</button>
</div>
</div>

<button className="w-full bg-primary hover:bg-primary-container text-on-primary py-4 rounded-xl font-headline font-black text-lg tracking-widest uppercase shadow-[0_0_20px_rgba(208,149,255,0.3)] transition-all duration-300 active:scale-95 mt-4" type="submit">
                        SIGN UP
                    </button>
</form>

<div className="space-y-6">
<div className="relative flex items-center justify-center">
<div className="flex-grow border-t border-outline-variant/30"></div>
<span className="flex-shrink mx-4 text-[10px] font-headline font-bold text-on-surface-variant uppercase tracking-widest">Or join with</span>
<div className="flex-grow border-t border-outline-variant/30"></div>
</div>
<div className="grid grid-cols-2 gap-4">
<button className="flex items-center justify-center gap-3 py-3 glass-input rounded-xl hover:bg-white/5 transition-colors duration-200 font-headline font-bold text-[12px] uppercase tracking-wider">
<span className="material-symbols-outlined text-lg" data-icon="brand_apple">ios</span>
                            Apple
                        </button>
<button className="flex items-center justify-center gap-3 py-3 glass-input rounded-xl hover:bg-white/5 transition-colors duration-200 font-headline font-bold text-[12px] uppercase tracking-wider">
<span className="material-symbols-outlined text-lg" data-icon="google">google</span>
                            Google
                        </button>
</div>
</div>

<div className="text-center space-y-4 pt-4">
<p className="text-sm font-body text-on-surface-variant">
                        Already have an account? 
                        <Link  className="text-primary font-bold hover:text-primary-container transition-colors ml-1"  to="/home" >Log In</Link>
</p>
<p className="text-[10px] text-on-surface-variant/60 leading-relaxed px-4">
                        By signing up, you agree to our <Link  className="underline hover:text-on-surface transition-colors"  to="/home" >Terms</Link> and <Link  className="underline hover:text-on-surface transition-colors"  to="/home" >Privacy Policy</Link>.
                    </p>
</div>
</div>
</section>
</main>

<div className="fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
<div className="fixed top-[20%] right-[-5%] w-[30%] h-[30%] bg-secondary/5 blur-[100px] rounded-full pointer-events-none -z-10"></div>

    </div>
  );
}
