import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="glass-nav sidebar border-r border-white/5 bg-[#0e0e0e]/80">
      <h2 className="headline-lg title mb-8 px-4 text-purple-400">Vocal Noir</h2>
      <nav className="flex flex-col gap-2">
        <Link to="/home" className="nav-item flex items-center gap-4 p-3 text-neutral-400 hover:text-white hover:bg-white/5 transition-all">
          <span className="material-symbols-outlined">home</span> <span className="font-headline tracking-widest text-sm uppercase">Home</span>
        </Link>
        <Link to="/playlist/1" className="nav-item flex items-center gap-4 p-3 text-neutral-400 hover:text-white hover:bg-white/5 transition-all">
          <span className="material-symbols-outlined">explore</span> <span className="font-headline tracking-widest text-sm uppercase">Discover</span>
        </Link>
        <Link to="/liked-songs" className="nav-item flex items-center gap-4 p-3 text-neutral-400 hover:text-white hover:bg-white/5 transition-all">
          <span className="material-symbols-outlined">library_music</span> <span className="font-headline tracking-widest text-sm uppercase">Library</span>
        </Link>
        <Link to="/profile" className="nav-item flex items-center gap-4 p-3 text-neutral-400 hover:text-white hover:bg-white/5 transition-all">
          <span className="material-symbols-outlined">person</span> <span className="font-headline tracking-widest text-sm uppercase">Profile</span>
        </Link>
        <Link to="/settings" className="nav-item flex items-center gap-4 p-3 text-neutral-400 hover:text-white hover:bg-white/5 transition-all">
          <span className="material-symbols-outlined">settings</span> <span className="font-headline tracking-widest text-sm uppercase">Settings</span>
        </Link>
      </nav>
      <div className="mt-auto px-4 sidebar-footer label-sm">
        The Sonic Gallery v1.0
      </div>
    </aside>
  );
};

export default Sidebar;
