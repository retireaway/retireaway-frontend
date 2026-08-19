const fs = require('fs');
const zlib = require('zlib');

const html = fs.readFileSync('scratch/homepage-version-2.html', 'utf8');
const manifestMatch = html.match(/<script type="__bundler\/manifest">\s*([\s\S]*?)\s*<\/script>/);

if (manifestMatch) {
  const manifest = JSON.parse(manifestMatch[1]);
  fs.mkdirSync('scratch/extracted', { recursive: true });
  for (const [uuid, entry] of Object.entries(manifest)) {
    const buffer = Buffer.from(entry.data, 'base64');
    const decompressed = entry.compressed ? zlib.gunzipSync(buffer) : buffer;
    
    // figure out extension
    let ext = 'txt';
    if (entry.mime.includes('text/html')) ext = 'html';
    else if (entry.mime.includes('text/javascript') || entry.mime.includes('application/javascript')) ext = 'js';
    else if (entry.mime.includes('text/css')) ext = 'css';
    else if (entry.mime.includes('text/babel') || entry.mime.includes('text/jsx')) ext = 'jsx';
    
    fs.writeFileSync(`scratch/extracted/${uuid}.${ext}`, decompressed);
  }
  console.log('Extracted files');
} else {
  console.log('Manifest not found');
}
