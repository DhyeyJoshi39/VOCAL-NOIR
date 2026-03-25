import fs from 'fs';

let npCode = fs.readFileSync('src/screens/NowPlayingSidhuMooseWala.jsx', 'utf8');
npCode = npCode.replace("import React from 'react';", "import React from 'react';\nimport usePlayerStore from '../store/usePlayerStore';");
npCode = npCode.replace('export default function NowPlayingSidhuMooseWala() {', 'export default function NowPlayingSidhuMooseWala() {\n  const { volume, setVolume } = usePlayerStore();');

npCode = npCode.replace(
  /<div className="w-24 h-1 bg-white\/10 rounded-full overflow-hidden">[\s]*<div className="h-full w-2\/3 bg-purple-400"><\/div>[\s]*<\/div>/,
  `<input type="range" min="0" max="100" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-24 h-1 rounded-full appearance-none cursor-pointer accent-purple-400" style={{ background: \`linear-gradient(to right, #c084fc \${volume}%, rgba(255,255,255,0.1) \${volume}%)\` }} />`
);
fs.writeFileSync('src/screens/NowPlayingSidhuMooseWala.jsx', npCode);

let homeCode = fs.readFileSync('src/screens/HomeDiscoverFeedVocalNoir.jsx', 'utf8');
homeCode = homeCode.replace("import React from 'react';", "import React, { useState } from 'react';\nimport usePlayerStore from '../store/usePlayerStore';");
homeCode = homeCode.replace('export default function HomeDiscoverFeedVocalNoir() {', `export default function HomeDiscoverFeedVocalNoir() {
  const [searchQuery, setSearchQuery] = useState('');
  const { playTrack } = usePlayerStore();

  const DUMMY_TRACKS = [
    { title: 'Softly', artist: 'Karan Aujla', album: 'Making Memories', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf2T1BvnNqb7IW0A0H1IoHrxMK0xi0tIARS9tq5GSAZKgKf0JmzjBakhIhvQnfXaBznI18Ah5tBQgFIFhTOIHVMU_cV9nMkC0x8XnZFQiSqKs9T6z0ioGFhfOGAjA0jVSjOThrkUs8akIBRdMmj3aen9XngNcZEWQJ6JvxUHhjWtZPyQlg6vomPo0dNcLl9U9hE9z-T02z3zSnq1N1NRMfV_jAWVff9NKf-LypnkIpwCldKIRHNxfYcJE3iltZbswUVGNrZrXnuM4' },
    { title: '295', artist: 'Sidhu Moose Wala', album: 'Moosetape', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALz0FaPRSc2l_JZ5JSmnXHDRXv9Q6KfBgRwlUyMD8Jrl08CSrx4YlohovSx_YNKuOUh4o8dfCqFNA_i0doIu7Kox37lmQxaJXSfirVBylGf7MhUK636Baczb-hdC-AS2GPNavBMlkBwYIY25Wv9SR9Q3I3QBIMAGU004GfBSyITWgUfzJqhwbKmqwVNRgp4RCKZ7rmGaCbhZ7jwZQF7FWITyiiX7K2PiFtvi_utEknGVOHWg5I_Vc7jAvMLsjIKD-rOnP1xXLUSPg' },
    { title: 'Excuses', artist: 'AP Dhillon', album: 'Hidden Gems', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWjUvPJLVAO2mHZ1FbGdTquh1_73_fSuTEeumRh51fbvqZ4Pp_QmYY8Kw-8eUtveyBS92w69-9rFpvqqoDYpQ2hM4U-Rs4PT-GRqtywTQi2fo0gZPEGgU1f4fqXOMrfKxO19c2HdjSm4N8XQMaFLfvyVHD4yn9upAQJ1aJFElEqzij7PjpvBSwTJYT5B7nROEgy2srqVYqMBHL9wYA2MVsmZ7pggDoZSiC9lyfZ9geqcDIUcyVuXDC1__RbX8XRN6-_-KL44vgQIc' },
    { title: 'Cheques', artist: 'Shubh', album: 'Still Rollin', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqKyB_c9dgS5yxQVa6nZrCSf27D6Z_g48WhRBqXn_9Yrs6DvJbL03tyw18qno6wB2vESjQ85te5--ibU3JawWdX4nlefSalhVtSj2L7MHEd6i_lukVGZbkRn5-VPMc-NPWeiL5jeT9-rCf7_wjgMkuDQOyd7p6iLH_MJygrmb0_wWKfmdNJsHsvLmrL57TsEbSS1tHRXdLftsvcTWJR3oOxePBHpK3fZ37LFwX3qeLedLRX32HVtYM5Zgsj2IcLkOFyZgQrrJpq-4' }
  ];

  const filteredTracks = searchQuery.trim() !== '' 
    ? DUMMY_TRACKS.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.artist.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];
`);

homeCode = homeCode.replace(/placeholder="Search artists, songs, albums" type="text"\s*\/>/, 'placeholder="Search artists, songs, albums" type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />');

const mainContentObj = homeCode.match(/<main[^>]*>([\s\S]*?)<\/main>/);
if (mainContentObj) {
  const originalMain = mainContentObj[1];
  const newMain = `
{searchQuery.trim() !== '' ? (
  <section className="mb-20">
    <h2 className="text-4xl font-headline font-bold text-white tracking-tighter uppercase mb-8 flex items-center gap-4">
      Search Results <span className="text-primary text-xl">({filteredTracks.length})</span>
    </h2>
    <div className="flex flex-col gap-4">
      {filteredTracks.map((track, i) => (
        <div key={i} onClick={() => playTrack(track)} className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low hover:bg-white/5 transition-colors cursor-pointer group border border-transparent hover:border-white/10">
          <div className="flex items-center gap-6">
            <span className="text-neutral-500 font-headline text-lg w-6 text-center">{i + 1}</span>
            <img src={track.cover} className="w-16 h-16 rounded-md object-cover" alt={track.title} />
            <div className="flex flex-col">
              <span className="text-white font-bold font-headline text-lg group-hover:text-primary transition-colors">{track.title}</span>
              <span className="text-neutral-400 text-sm">{track.artist}</span>
            </div>
          </div>
          <span className="text-neutral-500 text-sm hidden md:block">{track.album}</span>
          <button className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
          </button>
        </div>
      ))}
      {filteredTracks.length === 0 && (
         <div className="text-center py-20 text-neutral-500 font-headline text-2xl">No results found for "{searchQuery}"</div>
      )}
    </div>
  </section>
) : (
  <>
    ${originalMain}
  </>
)}
`;
  homeCode = homeCode.replace(mainContentObj[1], newMain);
}

homeCode = homeCode.replace(/<footer className="fixed bottom-0 left-0 w-full z-50 h-24[\s\S]*?<\/footer>/, '');

fs.writeFileSync('src/screens/HomeDiscoverFeedVocalNoir.jsx', homeCode);
console.log("Done refactoring UI components via script!");
