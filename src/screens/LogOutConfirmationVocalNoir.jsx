import React from 'react';
import { Link } from 'react-router-dom';
import './LogOutConfirmationVocalNoir.css';

export default function LogOutConfirmationVocalNoir() {
  return (
    <div className="LogOutConfirmationVocalNoir-screen w-full h-full">
      

<div className="fixed inset-0 z-0 overflow-hidden opacity-40 grayscale-[0.5] blur-md scale-105">

<aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-low flex flex-col py-8 px-6">
<div className="font-headline font-black italic text-primary mb-12">SONIC GALLERY</div>
<div className="space-y-6">
<div className="flex items-center gap-4 text-on-surface-variant"><span className="material-symbols-outlined">grid_view</span> GALLERY</div>
<div className="flex items-center gap-4 text-on-surface-variant"><span className="material-symbols-outlined">explore</span> DISCOVERY</div>
<div className="flex items-center gap-4 text-primary font-bold border-r-4 border-primary"><span className="material-symbols-outlined">settings</span> SETTINGS</div>
</div>
</aside>

<main className="ml-64 p-20 max-w-5xl mx-auto">
<h1 className="font-headline text-display-lg font-bold tracking-tight mb-12 text-on-surface">Settings</h1>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="p-8 bg-surface-container rounded-xl">
<div className="text-label-sm text-on-surface-variant uppercase tracking-widest mb-4">Account</div>
<div className="space-y-6">
<div className="flex justify-between items-center"><span className="font-headline text-xl">Profile Information</span><span className="material-symbols-outlined">chevron_right</span></div>
<div className="flex justify-between items-center"><span className="font-headline text-xl">Privacy &amp; Safety</span><span className="material-symbols-outlined">chevron_right</span></div>
<div className="flex justify-between items-center text-error"><span className="font-headline text-xl">Logout</span></div>
</div>
</div>
<div className="p-8 bg-surface-container rounded-xl">
<div className="text-label-sm text-on-surface-variant uppercase tracking-widest mb-4">Audio</div>
<div className="space-y-6">
<div className="flex justify-between items-center"><span className="font-headline text-xl">Streaming Quality</span><span className="text-primary font-bold">Hi-Fi</span></div>
<div className="flex justify-between items-center"><span className="font-headline text-xl">Equalizer</span><span className="material-symbols-outlined">tune</span></div>
</div>
</div>
</div>
</main>
</div>

<div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#000000]/80 backdrop-blur-sm p-6">

<div className="glass-panel w-full max-w-md p-10 rounded-[2.5rem] sonic-shadow border border-outline-variant/15 flex flex-col items-center text-center">

<div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-8">
<span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>logout</span>
</div>

<h2 className="font-headline text-4xl font-bold tracking-tight text-on-surface mb-4">Log Out?</h2>
<p className="text-on-surface-variant text-lg leading-relaxed mb-10 max-w-[280px]">
                Are you sure you want to log out of Vocal Noir?
            </p>

<div className="flex flex-col w-full gap-4">
<button className="w-full py-5 bg-gradient-to-br from-primary to-primary-container text-on-primary-container font-headline font-bold text-lg rounded-full active:scale-95 transition-all duration-200">
                    LOG OUT
                </button>
<button className="w-full py-5 text-secondary font-headline font-bold text-lg rounded-full hover:bg-white/5 active:scale-95 transition-all duration-200">
                    CANCEL
                </button>
</div>
</div>
</div>

<div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none z-10"></div>
<div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none z-10"></div>

    </div>
  );
}
