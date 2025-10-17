# Ghostty Theme Explorer

A simple web-based theme explorer for Ghostty terminal that lets you preview and apply themes easily.

## Features

- 🎨 Browse all 438 available Ghostty themes
- 🔍 Search themes by name
- 👁️ Live preview with realistic terminal output
- 🎯 Color palette visualization
- ⚡ One-click theme application
- ⌨️ Quick reload reminder (⌘⇧,)

## How to Use

### 1. Start the Server

```bash
node ghostty-theme-server.js
```

The server will run on `http://localhost:3456`

### 2. Open the Theme Explorer

Open `ghostty-theme-explorer.html` in your web browser:

```bash
open ghostty-theme-explorer.html
```

Or just double-click the HTML file in Finder.

### 3. Explore and Apply Themes

1. Browse themes in the left sidebar or use the search box
2. Click on a theme to see a live preview
3. Review the color palette and configuration
4. Click "Apply Theme" to update your Ghostty config
5. Press **⌘⇧,** (Cmd+Shift+Comma) in Ghostty to reload the config

### 4. Keep Testing

Keep another Ghostty window open with some console output to see how the theme looks in your everyday usage!

## Files

- `ghostty-theme-explorer.html` - The theme explorer UI
- `ghostty-theme-server.js` - Backend server for file operations
- `GHOSTTY-THEME-EXPLORER.md` - This file

## Configuration

The explorer automatically uses:
- **Config file:** `~/Library/Application Support/com.mitchellh.ghostty/config`
- **Themes directory:** `/Applications/Ghostty.app/Contents/Resources/ghostty/themes`

If your paths are different, edit the constants at the top of both files.

## Cleanup

When you're done, just:
1. Stop the server (Ctrl+C)
2. Close the browser tab
3. Delete the files if you want

Enjoy exploring! 🎨✨

