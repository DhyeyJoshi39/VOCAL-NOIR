import fs from 'fs';
import https from 'https';
import path from 'path';

const OUTPUT_DIR = './src/screens';
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Read the JSON output containing the new screen metadata
const jsonData = fs.readFileSync('C:/Users/Dhyey/.gemini/antigravity/brain/4c95b5ae-0b55-44ba-8038-c82c88472365/.system_generated/steps/256/output.txt', 'utf8');
const data = JSON.parse(jsonData);

const download = (url) => new Promise((resolve, reject) => {
  https.get(url, (res) => {
    let body = '';
    res.on('data', chunk => body += chunk);
    res.on('end', () => resolve(body));
  }).on('error', reject);
});

async function run() {
  const componentNames = [];

  for (const screen of data.screens) {
    if (!screen.htmlCode || !screen.htmlCode.downloadUrl) continue;
    
    const componentName = screen.title.replace(/[^a-zA-Z]/g, ''); 
    if (componentNames.includes(componentName)) continue;
    
    console.log(`Downloading: ${screen.title} -> ${componentName}`);
    const htmlCode = await download(screen.htmlCode.downloadUrl);
    
    const styleMatch = htmlCode.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
    const bodyMatch = htmlCode.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    
    const style = styleMatch ? styleMatch[1] : '';
    let body = bodyMatch ? bodyMatch[1] : '';
    body = body.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    
    fs.writeFileSync(path.join(OUTPUT_DIR, `${componentName}.css`), style);
    
    const jsxContent = `import React from 'react';
import './${componentName}.css';

export default function ${componentName}() {
  return (
    <div className="${componentName}-screen" style={{width: '100%', height: '100%'}} dangerouslySetInnerHTML={{ __html: \`${body.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} />
  );
}
`;
    // Prevent overriding the custom Home screen completely if it was already updated manually
    // Actually, we WANT to overwrite it because the user updated the designs!
    fs.writeFileSync(path.join(OUTPUT_DIR, `${componentName}.jsx`), jsxContent);
    componentNames.push(componentName);
  }
  
  console.log("Done downloading screens!");
}

run().catch(console.error);
