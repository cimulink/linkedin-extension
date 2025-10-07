# 🚀 Quick Start Guide

Get your LinkedIn Comment Helper running in 5 minutes!

---

## Step 1: Install Dependencies (1 min)

```bash
npm install
```

---

## Step 2: Create Icons (2 min)

### Option A: Use Online Tool (Easiest)
1. Go to https://www.favicon-generator.org/
2. Upload any image or create a simple design
3. Download as PNG
4. Rename and resize to create:
   - `assets/icons/icon16.png` (16x16)
   - `assets/icons/icon48.png` (48x48)
   - `assets/icons/icon128.png` (128x128)

### Option B: Quick Placeholder
Create simple colored squares with "LC" text using any image editor (Paint, Photoshop, etc.)

---

## Step 3: Build Extension (30 sec)

```bash
npm run build
```

Wait for "Compiled successfully" message.

---

## Step 4: Load in Chrome (30 sec)

1. Open Chrome
2. Go to: `chrome://extensions/`
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked**
5. Select the `dist` folder in your project

You should see the extension appear!

---

## Step 5: Get API Key (1 min)

Choose one provider:

### OpenRouter (Recommended for variety)
1. Go to: https://openrouter.ai/keys
2. Sign up / Log in
3. Create a new API key
4. Copy it

### Google Gemini (Free tier available)
1. Go to: https://aistudio.google.com/app/apikey
2. Sign in with Google
3. Create API key
4. Copy it

---

## Step 6: Configure Extension (30 sec)

1. Click the extension icon in Chrome toolbar
2. Click **Open Settings**
3. Select your provider (OpenRouter or Gemini)
4. Paste your API key
5. (Optional) Enable "Analyze Images" for Gemini
6. Click **Save Settings**
7. Click **Test API Key** to verify

---

## Step 7: Test on LinkedIn! (30 sec)

1. Go to: https://www.linkedin.com/feed/
2. Wait 2-3 seconds for extension to load
3. You should see **"✨ Generate Comment"** buttons on posts
4. Click one!
5. Edit the generated comment if needed
6. Click **Copy**
7. Paste into LinkedIn's comment box

---

## 🎉 You're Done!

### What You Can Do:

✅ **Generate Comments**: Click "✨ Generate Comment" on any post
✅ **Generate Replies**: Click LinkedIn's "Reply" button, then "✨ Generate Reply"
✅ **Regenerate**: Click "Regenerate" in sidebar with custom feedback
✅ **Track History**: View stats in the extension popup
✅ **Image Analysis**: Enable in settings for Gemini (analyzes post images)

---

## 💡 Pro Tips

1. **For OpenRouter users**:
   - Try different models in settings
   - Popular: `openai/gpt-3.5-turbo`, `anthropic/claude-3-haiku`

2. **For better comments**:
   - Use regenerate with feedback like:
     - "make it shorter"
     - "add a question"
     - "more professional"

3. **History tracking**:
   - Already commented posts show "✓ Commented"
   - Prevents duplicate comments
   - Auto-expires after 6 months

---

## 🐛 Issues?

**No buttons showing?**
- Refresh LinkedIn page
- Wait 2-3 seconds
- Check if settings are configured

**API errors?**
- Verify API key is correct
- Check you have credits (OpenRouter) or quota (Gemini)
- Test key in settings page

**Need help?**
- See `BUILD_INSTRUCTIONS.md` for detailed troubleshooting
- Check browser console (F12) for errors

---

## 📈 Development Mode

Want to make changes?

```bash
npm run dev
```

This watches for file changes. After each change:
1. Wait for compilation
2. Go to `chrome://extensions/`
3. Click refresh icon on your extension

---

**Enjoy your AI-powered LinkedIn engagement!** 🚀✨
