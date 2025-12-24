import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.join(__dirname, '..', 'dist');
const scriptPath = path.join(__dirname, '..', 'public', 'dashboard-console-capture.js');

function injectScript(htmlPath) {
  let html = fs.readFileSync(htmlPath, 'utf8');
  const script = fs.readFileSync(scriptPath, 'utf8');
  const scriptTag = `<script>${script}</script>`;
  
  if (!html.includes('dashboard-console-capture')) {
    html = html.replace('</head>', `${scriptTag}</head>`);
    fs.writeFileSync(htmlPath, html, 'utf8');
    console.log(`✓ Injected console capture into ${path.basename(htmlPath)}`);
  }
}

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.html')) {
      injectScript(filePath);
    }
  });
}

if (fs.existsSync(distDir)) {
  console.log('Injecting console capture script into HTML files...');
  processDirectory(distDir);
  console.log('✓ Console capture injection complete');
} else {
  console.error('dist directory not found. Run build first.');
  process.exit(1);
}