import React from 'react';
import './index.css';
import Sidebar from './components/Sidebar';
import HeroSection from './components/HeroSection';
import TrackList from './components/TrackList';
import GlassPlayer from './components/GlassPlayer';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main style={{ flex: 1, padding: 'var(--spacing-10)', paddingBottom: '120px', overflowY: 'auto' }}>
        <HeroSection />
        <TrackList />
      </main>
      <GlassPlayer />
    </div>
  );
}

export default App;
