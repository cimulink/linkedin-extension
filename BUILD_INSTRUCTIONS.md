# Build Instructions

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Setup Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Icons

Create icon files in `assets/icons/`:
- `icon16.png` (16x16)
- `icon48.png` (48x48)
- `icon128.png` (128x128)

See `assets/icons/README.md` for guidance.

### 3. Build the Extension

**Development build (with watch mode):**
```bash
npm run dev
```

**Production build:**
```bash
npm run build
```

The extension will be built to the `dist/` folder.

### 4. Load Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `dist` folder from this project

### 5. Configure the Extension

1. Click the extension icon in Chrome toolbar
2. Click "Open Settings"
3. Choose your LLM provider:
   - **OpenRouter**: Get API key from https://openrouter.ai/keys
   - **Gemini**: Get API key from https://aistudio.google.com/app/apikey
4. Enter your API key
5. (Optional) Enable image analysis
6. Click "Save Settings"

### 6. Test on LinkedIn

1. Go to https://www.linkedin.com/feed/
2. You should see "✨ Generate Comment" buttons on posts
3. Click a button to generate a comment
4. Edit if needed and copy to clipboard
5. Try clicking "Reply" on a comment to generate contextual replies

## Troubleshooting

### Extension not appearing
- Make sure you built the project (`npm run build`)
- Check that `dist/` folder exists and contains files
- Reload the extension in Chrome

### "Not Configured" in popup
- Open Settings and add your API key
- Test the API key using "Test API Key" button

### Buttons not showing on LinkedIn
- Wait 2-3 seconds after page load
- Refresh the LinkedIn page
- Check browser console for errors (F12)

### API errors
- Verify your API key is correct
- Check if you have credits (OpenRouter) or quota (Gemini)
- Make sure the model name is correct (OpenRouter only)

## Development Mode

For active development with auto-reload:

```bash
npm run dev
```

Then manually reload the extension in Chrome after each build completes.

## Clean Build

To remove all build artifacts:

```bash
npm run clean
npm run build
```

## File Structure

```
dist/
├── manifest.json
├── background.js
├── content.js
├── popup.html
├── popup.js
├── settings.html
├── settings.js
├── sidebar.html
├── sidebar.js
└── assets/
    └── icons/
```

All TypeScript files are compiled to JavaScript and bundled using Webpack.
