import fs from 'fs';

let env = '';
try {
  env = fs.readFileSync('.env.local', 'utf8');
} catch(e) {}

if (!env.includes('VITE_YOUTUBE_API_KEY')) {
  fs.writeFileSync('.env.local', env + '\nVITE_YOUTUBE_API_KEY=your_youtube_api_key_here\n');
  console.log('Appended VITE_YOUTUBE_API_KEY to .env.local');
} else {
  console.log('VITE_YOUTUBE_API_KEY already exists.');
}
