import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import GlassPlayer from '../components/GlassPlayer';
import usePlayerStore from '../store/usePlayerStore';
import NowPlayingSidhuMooseWala from '../screens/NowPlayingSidhuMooseWala';
import LogOutConfirmationVocalNoir from '../screens/LogOutConfirmationVocalNoir';
import QueueUpNext from '../screens/QueueUpNext';

export default function MainLayout() {
  const { isNowPlayingExpanded, isLyricsExpanded, isQueueExpanded, isLogoutModalOpen, closeOverlays } = usePlayerStore();
  
  return (
    <div className="flex h-screen overflow-hidden bg-[#0e0e0e] text-white w-full relative">
      <Sidebar />
      <div className="flex-1 overflow-y-auto relative pb-24">
        <Outlet />
      </div>
      <GlassPlayer />

      {/* Now Playing Overlay */}
      <div className={`fixed inset-0 z-[100] transition-all duration-500 origin-bottom transform ${isNowPlayingExpanded ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'}`}>
        <div className="relative w-full h-full bg-[#0e0e0e]">
          <NowPlayingSidhuMooseWala />
          <button 
            onClick={closeOverlays}
            className="absolute top-6 left-6 z-[1000] w-12 h-12 bg-black/40 hover:bg-black/80 rounded-full flex items-center justify-center text-white backdrop-blur-md transition-colors"
          >
            <span className="material-symbols-outlined">keyboard_arrow_down</span>
          </button>
        </div>
      </div>

            {/* Queue Overlay */}
      <div className={`fixed inset-0 z-[115] transition-all duration-500 origin-bottom transform ${isQueueExpanded ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'}`}>
        <div className="relative w-full h-full bg-[#0e0e0e]">
          <QueueUpNext />
          <button onClick={closeOverlays} className="absolute top-6 left-6 z-[1000] w-12 h-12 bg-black/40 hover:bg-black/80 rounded-full flex items-center justify-center text-white backdrop-blur-md transition-colors"><span className="material-symbols-outlined">keyboard_arrow_down</span></button>
        </div>
      </div>

      {/* Logout Modal Overlay */}
      <div className={`fixed inset-0 z-[120] flex items-center justify-center transition-opacity duration-300 ${isLogoutModalOpen ? 'opacity-100 pointer-events-auto bg-black/50 backdrop-blur-sm' : 'opacity-0 pointer-events-none'}`} onClick={closeOverlays}>
        <div className="w-full h-full" onClick={e => e.stopPropagation()}>
          <LogOutConfirmationVocalNoir />
        </div>
      </div>
    </div>
  );
}
