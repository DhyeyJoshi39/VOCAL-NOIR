import fs from 'fs';
import path from 'path';

const dir = 'src/screens';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let code = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // 1. Fix JSX inline style rendering invariant crashes globally
  if (code.includes('style="')) {
     code = code.replace(/style="([^"]*)"/g, (match, styleVal) => {
        if (styleVal.includes('font-size: 20px')) return `style={{ fontSize: '20px' }}`;
        if (styleVal.includes('font-weight: 500')) return `style={{ fontWeight: 500 }}`;
        console.warn("Stripped unsupported raw string style:", match);
        return ''; // Strip unrecognized raw styles to prevent React crashes entirely
     });
     modified = true;
  }

  // 2. Remove obsolete mock dummy footers mapping overlap with the persistent GlassPlayer 
  if (code.includes('<footer') && file !== 'SettingsVocalNoir.jsx') {
      const footerMatch = code.match(/<footer className="fixed bottom-0 left-0 w-full[\s\S]*?<\/footer>/);
      if (footerMatch) {
          code = code.replace(footerMatch[0], '');
          modified = true;
      }
  }

  if (modified) {
     fs.writeFileSync(filePath, code);
     console.log(`Patched JSX syntax and layouts in ${file}`);
  }
});
