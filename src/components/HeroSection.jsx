import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="label-sm genre-tag">Electronic / Synth</span>
        <h1 className="display-lg hero-title">Midnight<br/>Syndicate</h1>
        <p className="body-md hero-desc">The new album exploring the depths of neon-lit soundscapes. An aggressive approach to modern electronic design.</p>
        <button className="btn-primary">Listen Now</button>
      </div>
      <div className="hero-image-container">
         <div className="hero-glow"></div>
         <img src="https://images.unsplash.com/photo-1614619047710-534bcad038be?auto=format&fit=crop&q=80&w=800" alt="Album Cover" className="hero-image" />
      </div>
    </section>
  );
};

export default HeroSection;
