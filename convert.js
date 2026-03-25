import fs from 'fs';
import path from 'path';

const dir = 'src/screens';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let code = fs.readFileSync(filePath, 'utf8');
  const htmlMatch = code.match(/__html:\s*`([\s\S]*?)`\s*}}/);

  if (htmlMatch) {
    let html = htmlMatch[1];
    
    html = html.replace(/class=/g, 'className=');
    html = html.replace(/for=/g, 'htmlFor=');
    html = html.replace(/<!--[\s\S]*?-->/g, ''); 
    
    html = html.replace(/style="([^"]*)"/g, (match, styleVal) => {
      if (styleVal.includes('font-variation-settings')) {
        return `style={{ fontVariationSettings: "'FILL' 1" }}`;
      }
      return match;
    });
    
    // Fix unclosed tags
    html = html.replace(/<img([^>]*[^\/])>/g, '<img$1 />');
    html = html.replace(/<input([^>]*[^\/])>/g, '<input$1 />');
    html = html.replace(/<br\s*>/g, '<br />');
    html = html.replace(/<hr([^>]*[^\/])>/g, '<hr$1 />');
    
    // Convert <a> to <Link>
    html = html.replace(/<a\b([^>]*)href="[^"]*"([^>]*)>([\s\S]*?)<\/a>/g, (match, before, after, inner) => {
      let to = '"/home"';
      let textStr = inner.toLowerCase();
      if (textStr.includes('library') || textStr.includes('liked')) to = '"/liked-songs"';
      else if (textStr.includes('settings')) to = '"/settings"';
      else if (textStr.includes('home')) to = '"/home"';
      else if (textStr.includes('profile') || textStr.includes('artist')) to = '"/profile"';
      else if (textStr.includes('search') || textStr.includes('discover')) to = '"/search"';
      
      return `<Link ${before} to=${to} ${after}>${inner}</Link>`;
    });
    
    // Inject special link for settings icon
    html = html.replace(/<span className="(material-symbols-outlined[^"]*)"([^>]*)data-icon="settings"([^>]*)>settings<\/span>/g, 
      '<Link to="/settings"><span className="$1" $2 data-icon="settings" $3>settings</span></Link>'
    );

    const jsxFile = `import React from 'react';
import { Link } from 'react-router-dom';
import './${file.replace('.jsx', '.css')}';

export default function ${file.replace('.jsx', '')}() {
  return (
    <div className="${file.replace('.jsx', '')}-screen w-full h-full">
      ${html}
    </div>
  );
}
`;
    
    fs.writeFileSync(filePath, jsxFile);
    console.log(`Converted ${file} to JSX!`);
  }
});
