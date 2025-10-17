#!/usr/bin/env node

const http = require('http');
const fs = require('fs');
const path = require('path');

const CONFIG_PATH = '~/Library/Application Support/com.mitchellh.ghostty/config';
const THEMES_PATH = '/Applications/Ghostty.app/Contents/Resources/ghostty/themes';
const PORT = 3456;

// Parse theme file
function parseTheme(content) {
  const theme = {
    palette: {},
  };

  const lines = content.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const match = trimmed.match(/^([^=]+)=(.+)$/);
    if (!match) {
      continue;
    }

    const key = match[1].trim();
    const value = match[2].trim();

    if (key === 'palette') {
      const paletteMatch = value.match(/^(\d+)=(.+)$/);
      if (paletteMatch) {
        theme.palette[paletteMatch[1]] = paletteMatch[2];
      }
    } else {
      theme[key] = value;
    }
  }

  return theme;
}

// Update config file with new theme
function updateConfig(themeName) {
  try {
    let config = fs.readFileSync(CONFIG_PATH, 'utf8');

    // Replace or add theme line
    if (config.includes('theme =')) {
      config = config.replace(/^theme\s*=.*/m, `theme = ${themeName}`);
    } else {
      config += `\ntheme = ${themeName}\n`;
    }

    fs.writeFileSync(CONFIG_PATH, config, 'utf8');
    return true;
  } catch (error) {
    console.error('Error updating config:', error);
    return false;
  }
}

const server = http.createServer((req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Get list of themes
  if (req.url === '/themes' && req.method === 'GET') {
    try {
      const files = fs.readdirSync(THEMES_PATH);
      // Filter out hidden files and sort
      const themes = files
        .filter((f) => !f.startsWith('.'))
        .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(themes));
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: error.message }));
    }
    return;
  }

  // Get specific theme
  if (req.url.startsWith('/theme/') && req.method === 'GET') {
    try {
      const themeName = decodeURIComponent(req.url.substring(7));
      const themePath = path.join(THEMES_PATH, themeName);

      if (!fs.existsSync(themePath)) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Theme not found' }));
        return;
      }

      const content = fs.readFileSync(themePath, 'utf8');
      const theme = parseTheme(content);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(theme));
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: error.message }));
    }
    return;
  }

  // Apply theme
  if (req.url === '/apply' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const { theme } = JSON.parse(body);
        const success = updateConfig(theme);

        if (success) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true }));
        } else {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Failed to update config' }));
        }
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: error.message }));
      }
    });
    return;
  }

  // 404
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
});

server.listen(PORT, () => {
  console.log(`🎨 Ghostty Theme Explorer server running at http://localhost:${PORT}`);
  console.log(`📁 Themes directory: ${THEMES_PATH}`);
  console.log(`⚙️  Config file: ${CONFIG_PATH}`);
  console.log('');
  console.log('Open ghostty-theme-explorer.html in your browser to get started!');
});
