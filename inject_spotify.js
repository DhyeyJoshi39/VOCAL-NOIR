import fs from 'fs';

let code = fs.readFileSync('src/screens/HomeDiscoverFeedVocalNoir.jsx', 'utf8');

const oldStateBlock = `  const [searchQuery, setSearchQuery] = useState('');
  const { playTrack } = usePlayerStore();

  const DUMMY_TRACKS = [
    { title: 'Softly', artist: 'Karan Aujla', album: 'Making Memories', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf2T1BvnNqb7IW0A0H1IoHrxMK0xi0tIARS9tq5GSAZKgKf0JmzjBakhIhvQnfXaBznI18Ah5tBQgFIFhTOIHVMU_cV9nMkC0x8XnZFQiSqKs9T6z0ioGFhfOGAjA0jVSjOThrkUs8akIBRdMmj3aen9XngNcZEWQJ6JvxUHhjWtZPyQlg6vomPo0dNcLl9U9hE9z-T02z3zSnq1N1NRMfV_jAWVff9NKf-LypnkIpwCldKIRHNxfYcJE3iltZbswUVGNrZrXnuM4' },
    { title: '295', artist: 'Sidhu Moose Wala', album: 'Moosetape', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALz0FaPRSc2l_JZ5JSmnXHDRXv9Q6KfBgRwlUyMD8Jrl08CSrx4YlohovSx_YNKuOUh4o8dfCqFNA_i0doIu7Kox37lmQxaJXSfirVBylGf7MhUK636Baczb-hdC-AS2GPNavBMlkBwYIY25Wv9SR9Q3I3QBIMAGU004GfBSyITWgUfzJqhwbKmqwVNRgp4RCKZ7rmGaCbhZ7jwZQF7FWITyiiX7K2PiFtvi_utEknGVOHWg5I_Vc7jAvMLsjIKD-rOnP1xXLUSPg' },
    { title: 'Excuses', artist: 'AP Dhillon', album: 'Hidden Gems', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWjUvPJLVAO2mHZ1FbGdTquh1_73_fSuTEeumRh51fbvqZ4Pp_QmYY8Kw-8eUtveyBS92w69-9rFpvqqoDYpQ2hM4U-Rs4PT-GRqtywTQi2fo0gZPEGgU1f4fqXOMrfKxO19c2HdjSm4N8XQMaFLfvyVHD4yn9upAQJ1aJFElEqzij7PjpvBSwTJYT5B7nROEgy2srqVYqMBHL9wYA2MVsmZ7pggDoZSiC9lyfZ9geqcDIUcyVuXDC1__RbX8XRN6-_-KL44vgQIc' },
    { title: 'Cheques', artist: 'Shubh', album: 'Still Rollin', cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqKyB_c9dgS5yxQVa6nZrCSf27D6Z_g48WhRBqXn_9Yrs6DvJbL03tyw18qno6wB2vESjQ85te5--ibU3JawWdX4nlefSalhVtSj2L7MHEd6i_lukVGZbkRn5-VPMc-NPWeiL5jeT9-rCf7_wjgMkuDQOyd7p6iLH_MJygrmb0_wWKfmdNJsHsvLmrL57TsEbSS1tHRXdLftsvcTWJR3oOxePBHpK3fZ37LFwX3qeLedLRX32HVtYM5Zgsj2IcLkOFyZgQrrJpq-4' }
  ];

  const filteredTracks = searchQuery.trim() !== '' 
    ? DUMMY_TRACKS.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.artist.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];`;

const newStateBlock = `  const [searchQuery, setSearchQuery] = useState('');
  const [filteredTracks, setFilteredTracks] = useState([]);
  const { playTrack, fetchInitialData, isBootstrapped, recentTracks, madeForYouTracks } = usePlayerStore();

  React.useEffect(() => {
    if (!isBootstrapped) fetchInitialData();
  }, [isBootstrapped, fetchInitialData]);

  React.useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredTracks([]);
      return;
    }
    const timer = setTimeout(async () => {
      const { searchTracks } = await import('../services/spotifyService.js');
      const results = await searchTracks(searchQuery);
      if (results) setFilteredTracks(results);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);`;

code = code.replace(oldStateBlock, newStateBlock);

// 2. Replace the Recently Played Grid
const recentlyPlayedMatch = code.match(/<h2 className="text-4xl font-headline font-bold text-white tracking-tighter uppercase">Recently Played<\/h2>[\s\S]*?<section className="mb-20">/);

if (recentlyPlayedMatch) {
  const replacement = `<h2 className="text-4xl font-headline font-bold text-white tracking-tighter uppercase">Recently Played</h2>
<div className="h-1 w-12 bg-primary mt-2"></div>
</div>
<button className="text-primary font-headline text-sm uppercase tracking-widest font-bold hover:underline">View All</button>
</div>
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
{recentTracks.map((track, i) => (
  <div key={i} onClick={() => playTrack(track)} className="group relative aspect-square bg-surface-container-low rounded-xl overflow-hidden cursor-pointer">
    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" alt={track.title} src={track.cover || 'https://via.placeholder.com/300'}/>
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
    <div className="absolute bottom-4 left-4 right-4">
      <p className="text-white font-headline font-bold text-lg leading-tight truncate">{track.title}</p>
      <p className="text-neutral-400 text-xs font-label uppercase tracking-widest mt-1 truncate">{track.artist}</p>
    </div>
    <button className="absolute right-4 bottom-4 w-12 h-12 bg-primary text-on-primary-container rounded-full flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-xl">
      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
    </button>
  </div>
))}
</div>
</section>

<section className="mb-20">`;
  code = code.replace(recentlyPlayedMatch[0], replacement);
}

// 3. Replace Made For You Grid
const madeForYouMatch = code.match(/<h2 className="text-4xl font-headline font-bold text-white tracking-tighter uppercase mb-8">Made For You<\/h2>\s*<div className="flex gap-8 overflow-x-auto pb-6 -mx-2 px-2 scrollbar-hide">[\s\S]*?<\/section>/);

if (madeForYouMatch) {
  const mfyReplacement = `<h2 className="text-4xl font-headline font-bold text-white tracking-tighter uppercase mb-8">Made For You</h2>
<div className="flex gap-8 overflow-x-auto pb-6 -mx-2 px-2 scrollbar-hide">
{madeForYouTracks.map((track, i) => (
  <div key={i} onClick={() => playTrack(track)} className="min-w-[280px] group cursor-pointer">
    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-surface-container">
      <img className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-500 hover:grayscale-0 hover:brightness-100" alt={track.title} src={track.cover || 'https://via.placeholder.com/300'}/>
      <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
        <span className="text-primary font-black text-4xl font-headline italic tracking-tighter opacity-80">0{i+1}</span>
        <div>
          <h3 className="text-white font-headline font-black text-3xl uppercase leading-none truncate">{track.title}</h3>
          <div className="h-1.5 w-full bg-primary mt-2"></div>
        </div>
      </div>
    </div>
    <p className="text-on-surface font-headline font-medium text-lg truncate">{track.title}</p>
    <p className="text-neutral-500 text-sm font-label truncate">{track.artist}</p>
  </div>
))}
</div>
</section>`;
    code = code.replace(madeForYouMatch[0], mfyReplacement);
}

fs.writeFileSync('src/screens/HomeDiscoverFeedVocalNoir.jsx', code);
console.log("Successfully injected Spotify API mapping into Home screen!");
