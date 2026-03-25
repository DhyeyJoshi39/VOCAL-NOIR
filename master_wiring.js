import fs from 'fs';

// 1. App.jsx - Add PrivateRoute logic
let appJSX = fs.readFileSync('src/App.jsx', 'utf8');
appJSX = appJSX.replace(`import { BrowserRouter, Routes, Route } from 'react-router-dom';`, `import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';\n\nconst PrivateRoute = ({ children }) => {\n  const isAuth = localStorage.getItem('user');\n  return isAuth ? children : <Navigate to="/" />;\n};\n`);
appJSX = appJSX.replace(`<Route element={<MainLayout />}>`, `<Route element={<PrivateRoute><MainLayout /></PrivateRoute>}>`);
fs.writeFileSync('src/App.jsx', appJSX);

// 2. WelcomeOnboardingVocalNoir.jsx - Auth Injection
let authJSX = fs.readFileSync('src/screens/WelcomeOnboardingVocalNoir.jsx', 'utf8');
authJSX = authJSX.replace(`<Link  className="font-label text-sm uppercase tracking-widest text-white/50 hover:text-white transition-all duration-300 group flex items-center gap-2"  to="/home" >`, `<Link  className="font-label text-sm uppercase tracking-widest text-white/50 hover:text-white transition-all duration-300 group flex items-center gap-2"  to="/home" onClick={() => localStorage.setItem('user', 'true')}>`);
fs.writeFileSync('src/screens/WelcomeOnboardingVocalNoir.jsx', authJSX);

// 3. MainLayout.jsx - Add Queue overlay
let mainLayoutJSX = fs.readFileSync('src/layouts/MainLayout.jsx', 'utf8');
mainLayoutJSX = mainLayoutJSX.replace(`import LogOutConfirmationVocalNoir from '../screens/LogOutConfirmationVocalNoir';`, `import LogOutConfirmationVocalNoir from '../screens/LogOutConfirmationVocalNoir';\nimport QueueUpNext from '../screens/QueueUpNext';`);
mainLayoutJSX = mainLayoutJSX.replace(`const { isNowPlayingExpanded, isLyricsExpanded, isLogoutModalOpen, closeOverlays } = usePlayerStore();`, `const { isNowPlayingExpanded, isLyricsExpanded, isQueueExpanded, isLogoutModalOpen, closeOverlays } = usePlayerStore();`);
mainLayoutJSX = mainLayoutJSX.replace(`{/* Logout Modal Overlay */}`, `      {/* Queue Overlay */}\n      <div className={\`fixed inset-0 z-[115] transition-all duration-500 origin-bottom transform \${isQueueExpanded ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'}\`}>\n        <div className="relative w-full h-full bg-[#0e0e0e]">\n          <QueueUpNext />\n          <button onClick={closeOverlays} className="absolute top-6 left-6 z-[1000] w-12 h-12 bg-black/40 hover:bg-black/80 rounded-full flex items-center justify-center text-white backdrop-blur-md transition-colors"><span className="material-symbols-outlined">keyboard_arrow_down</span></button>\n        </div>\n      </div>\n\n      {/* Logout Modal Overlay */}`);
fs.writeFileSync('src/layouts/MainLayout.jsx', mainLayoutJSX);

// 4. usePlayerStore.js - Add Queue ecosystem and Next/Prev Math
let storeCode = fs.readFileSync('src/store/usePlayerStore.js', 'utf8');
storeCode = storeCode.replace(`queue: [],`, `queue: [],\n  currentIndex: 0,\n  isShuffle: false,\n  isQueueExpanded: false,`);
storeCode = storeCode.replace(`toggleNowPlaying: () => set((state) => ({ isNowPlayingExpanded: !state.isNowPlayingExpanded, isLyricsExpanded: false })),`, `toggleNowPlaying: () => set((state) => ({ isNowPlayingExpanded: !state.isNowPlayingExpanded, isLyricsExpanded: false, isQueueExpanded: false })),`);
storeCode = storeCode.replace(`toggleLyrics: () => set((state) => ({ isLyricsExpanded: !state.isLyricsExpanded })),`, `toggleLyrics: () => set((state) => ({ isLyricsExpanded: !state.isLyricsExpanded, isNowPlayingExpanded: false, isQueueExpanded: false })),`);
storeCode = storeCode.replace(`closeOverlays: () => set({ isNowPlayingExpanded: false, isLyricsExpanded: false, isLogoutModalOpen: false }),`, `toggleQueue: () => set((state) => ({ isQueueExpanded: !state.isQueueExpanded, isNowPlayingExpanded: false, isLyricsExpanded: false })),\n  closeOverlays: () => set({ isNowPlayingExpanded: false, isLyricsExpanded: false, isQueueExpanded: false, isLogoutModalOpen: false }),`);
storeCode = storeCode.replace(`togglePlay: () => set((state) => {\n    const nextPlayState = !state.isPlaying;`, `toggleShuffle: () => set((state) => ({ isShuffle: !state.isShuffle })),\n  togglePlay: () => set((state) => {\n    const nextPlayState = !state.isPlaying;`);
// Insert nextTrack prevTrack
storeCode = storeCode.replace(`addToQueue: (track) => set((state) => ({ queue: [...state.queue, track] })),`, `addToQueue: (track) => set((state) => {
    const newQueue = [...state.queue, track];
    // Auto-start queue sequence if 1st song
    if (newQueue.length === 1 && !state.isPlaying) {
        get().setTrack(track);
        return { queue: newQueue, currentIndex: 0 };
    }
    return { queue: newQueue };
  }),
  nextTrack: () => set((state) => {
    if (state.queue.length === 0) return state;
    let idx = state.isShuffle ? Math.floor(Math.random() * state.queue.length) : (state.currentIndex + 1) % state.queue.length;
    get().setTrack(state.queue[idx]);
    return { currentIndex: idx };
  }),
  prevTrack: () => set((state) => {
    if (state.queue.length === 0) return state;
    let idx = state.currentIndex - 1;
    if (idx < 0) idx = state.queue.length - 1;
    get().setTrack(state.queue[idx]);
    return { currentIndex: idx };
  }),`);
fs.writeFileSync('src/store/usePlayerStore.js', storeCode);

// 5. GlassPlayer.jsx - Next/Prev/Toggle injections
let glassJSX = fs.readFileSync('src/components/GlassPlayer.jsx', 'utf8');
glassJSX = glassJSX.replace(`import { Link } from 'react-router-dom';\nimport './GlassPlayer.css';`, `import { Link } from 'react-router-dom';\nimport './GlassPlayer.css';`);
if(!glassJSX.includes('react-router-dom')) glassJSX = glassJSX.replace(`import './GlassPlayer.css';`, `import { Link } from 'react-router-dom';\nimport './GlassPlayer.css';`);

glassJSX = glassJSX.replace(/youtubePlayerInstance\s*}\s*=\s*usePlayerStore\(\);/, `youtubePlayerInstance,\n    nextTrack,\n    prevTrack,\n    toggleLyrics,\n    toggleQueue\n  } = usePlayerStore();`);

glassJSX = glassJSX.replace(`<span className="label-sm player-artist text-neutral-400">{currentTrack.artist}</span>`, `<Link to="/profile" className="label-sm player-artist text-neutral-400 hover:text-white hover:underline transition-all" onClick={e => e.stopPropagation()}>{currentTrack.artist}</Link>`);

glassJSX = glassJSX.replace(`<button className="control-btn material-symbols-outlined text-white/70 hover:text-white transition-colors">skip_previous</button>`, `<button className="control-btn material-symbols-outlined text-white/70 hover:text-white transition-colors" onClick={(e) => { e.stopPropagation(); prevTrack(); }}>skip_previous</button>`);
glassJSX = glassJSX.replace(`<button className="control-btn material-symbols-outlined text-white/70 hover:text-white transition-colors">skip_next</button>`, `<button className="control-btn material-symbols-outlined text-white/70 hover:text-white transition-colors" onClick={(e) => { e.stopPropagation(); nextTrack(); }}>skip_next</button>`);

glassJSX = glassJSX.replace(`<div className="player-volume hidden md:flex items-center gap-3 w-48 justify-end" onClick={e => e.stopPropagation()}>`, `<div className="player-volume hidden md:flex items-center gap-3 w-48 justify-end" onClick={e => e.stopPropagation()}>\n         <button onClick={toggleLyrics} className="hover:text-white text-white/40 transition-colors"><span className="material-symbols-outlined text-sm">lyrics</span></button>\n         <button onClick={toggleQueue} className="hover:text-white text-white/40 transition-colors"><span className="material-symbols-outlined text-sm">queue_music</span></button>\n`);

fs.writeFileSync('src/components/GlassPlayer.jsx', glassJSX);

// 6. NowPlayingSidhuMooseWala.jsx - DOM state linkages
let nowJSX = fs.readFileSync('src/screens/NowPlayingSidhuMooseWala.jsx', 'utf8');
nowJSX = nowJSX.replace(`const { volume, setVolume } = usePlayerStore();`, `const { currentTrack, isPlaying, togglePlay, nextTrack, prevTrack, isShuffle, toggleShuffle } = usePlayerStore();`);
nowJSX = nowJSX.replace(`data-alt="Dark dramatic album art with neon purple highlights" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYq8ZMxNzptpR04EFq79-w8IGvMbhueX9Z_w6pGOrpzkyLtIvLMp_DxqnDS08SHp0EEl4VlRF1Lh9Qnx_vVAQhg-oYhH0REkqvaBPbztHBrE_fBDmJZTes-eHZO_8BzkSS1ybEqARtE_emDxyS4FtB0_Nr-jC_BjDzXnvz6cKYAUjWBgoFACQSvM_S45TReKkp3pUSfRr9m6ivLNVFvpSt2ul8vRTXOVNEBrrcWAPOyHVS-44fM-78saK27v0I27Dqgq3WTQq-7R8"/>`, `alt="Album Art" src={currentTrack.cover}/>`);
nowJSX = nowJSX.replace(`<h1 className="font-headline text-7xl md:text-8xl font-black tracking-tighter text-white leading-tight">295</h1>`, `<h1 className="font-headline text-6xl md:text-8xl font-black tracking-tighter text-white leading-tight">{currentTrack.title}</h1>`);
nowJSX = nowJSX.replace(`<p className="font-headline text-2xl md:text-3xl text-primary font-medium opacity-90">Sidhu Moose Wala</p>`, `<p className="font-headline text-2xl md:text-3xl text-primary font-medium opacity-90">{currentTrack.artist}</p>`);

nowJSX = nowJSX.replace(`<button className="text-white hover:text-primary transition-colors active:scale-90">\n<span className="material-symbols-outlined text-3xl" data-icon="shuffle">shuffle</span>\n</button>`, `<button className={\`hover:text-primary transition-colors active:scale-90 \${isShuffle ? 'text-primary' : 'text-white'}\`} onClick={toggleShuffle}>\n<span className="material-symbols-outlined text-3xl" data-icon="shuffle">shuffle</span>\n</button>`);

nowJSX = nowJSX.replace(`<button className="text-white hover:text-primary transition-colors active:scale-90">\n<span className="material-symbols-outlined text-4xl" data-icon="skip_previous">skip_previous</span>\n</button>`, `<button className="text-white hover:text-primary transition-colors active:scale-90" onClick={prevTrack}>\n<span className="material-symbols-outlined text-4xl" data-icon="skip_previous">skip_previous</span>\n</button>`);

nowJSX = nowJSX.replace(`<button className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-on-primary hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_0_30px_rgba(208,149,255,0.4)]">\n<span className="material-symbols-outlined text-5xl font-variation-settings-fill" data-icon="pause" style={{ fontVariationSettings: "'FILL' 1" }}>pause</span>\n</button>`, `<button className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-on-primary hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_0_30px_rgba(208,149,255,0.4)]" onClick={togglePlay}>\n<span className="material-symbols-outlined text-5xl font-variation-settings-fill" style={{ fontVariationSettings: "'FILL' 1" }}>{isPlaying ? 'pause' : 'play_arrow'}</span>\n</button>`);

nowJSX = nowJSX.replace(`<button className="text-white hover:text-primary transition-colors active:scale-90">\n<span className="material-symbols-outlined text-4xl" data-icon="skip_next">skip_next</span>\n</button>`, `<button className="text-white hover:text-primary transition-colors active:scale-90" onClick={nextTrack}>\n<span className="material-symbols-outlined text-4xl" data-icon="skip_next">skip_next</span>\n</button>`);
fs.writeFileSync('src/screens/NowPlayingSidhuMooseWala.jsx', nowJSX);

console.log('Master wiring successful!');
