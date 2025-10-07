# ✅ Setup Checklist

Follow this checklist to get your LinkedIn Comment Helper extension up and running!

---

## 🎯 Pre-Build Checklist

### 1. ✅ Project Setup
- [ ] Navigate to project directory
- [ ] Run `npm install`
- [ ] Wait for all dependencies to install

### 2. ✅ Create Extension Icons
- [ ] Go to `assets/icons/` folder
- [ ] Create `icon16.png` (16x16 pixels)
- [ ] Create `icon48.png` (48x48 pixels)
- [ ] Create `icon128.png` (128x128 pixels)

**Quick Icon Creation Options:**
- Use https://www.favicon-generator.org/
- Use Canva, Figma, or Photoshop
- Create simple colored squares with "LC" text

### 3. ✅ Build Extension
- [ ] Run `npm run build`
- [ ] Verify no errors in terminal
- [ ] Confirm `dist/` folder was created
- [ ] Check `dist/` contains: manifest.json, background.js, content.js, popup.html, settings.html

---

## 🔧 Chrome Setup Checklist

### 4. ✅ Load Extension in Chrome
- [ ] Open Chrome browser
- [ ] Navigate to `chrome://extensions/`
- [ ] Enable "Developer mode" (toggle in top right)
- [ ] Click "Load unpacked" button
- [ ] Select the `dist` folder from your project
- [ ] Verify extension appears in the list
- [ ] Pin extension to toolbar (optional but recommended)

### 5. ✅ Get API Key

**Choose ONE provider:**

#### Option A: OpenRouter
- [ ] Go to https://openrouter.ai/keys
- [ ] Create account / Sign in
- [ ] Create new API key
- [ ] Copy the API key
- [ ] Add credits to account (if needed)

#### Option B: Google Gemini
- [ ] Go to https://aistudio.google.com/app/apikey
- [ ] Sign in with Google account
- [ ] Click "Create API Key"
- [ ] Copy the API key

### 6. ✅ Configure Extension
- [ ] Click extension icon in Chrome toolbar
- [ ] Click "Open Settings"
- [ ] Select your LLM provider (OpenRouter or Gemini)
- [ ] Paste your API key
- [ ] (Optional) Enter model name if using OpenRouter (e.g., `openai/gpt-3.5-turbo`)
- [ ] (Optional) Enable "Analyze Images" if using Gemini
- [ ] Click "Save Settings"
- [ ] Click "Test API Key" to verify it works
- [ ] Confirm you see "API key is valid!" message

---

## 🧪 Testing Checklist

### 7. ✅ Test Comment Generation
- [ ] Go to https://www.linkedin.com/feed/
- [ ] Wait 2-3 seconds for page to load
- [ ] Look for "✨ Generate Comment" buttons on posts
- [ ] Click a "Generate Comment" button
- [ ] Verify sidebar appears on right side
- [ ] Check that a comment was generated
- [ ] Try editing the comment
- [ ] Click "📋 Copy" button
- [ ] Paste into LinkedIn's comment box (to verify it copied)
- [ ] Notice the post now shows "✓ Commented"

### 8. ✅ Test Reply Generation
- [ ] Find a post with existing comments
- [ ] Click LinkedIn's "Reply" button on a comment
- [ ] Look for "✨ Generate Reply" button in the reply box
- [ ] Click it
- [ ] Verify reply was generated and inserted into the input field
- [ ] Test posting the reply (optional)

### 9. ✅ Test Regeneration
- [ ] Generate a comment on a post
- [ ] In the sidebar, click "🔄 Regenerate"
- [ ] Enter feedback like "make it shorter"
- [ ] Click "Generate with Feedback"
- [ ] Verify new comment appears
- [ ] Try different feedback: "add a question", "more professional", etc.

### 10. ✅ Test Image Analysis (Gemini only)
- [ ] Ensure "Analyze Images" is enabled in settings
- [ ] Ensure you're using Gemini provider
- [ ] Find a LinkedIn post with an image
- [ ] Click "Generate Comment"
- [ ] Verify the generated comment references the image content

### 11. ✅ Test History & Stats
- [ ] Generate and copy 2-3 comments
- [ ] Click extension icon
- [ ] Verify stats show correct numbers (This Week, This Month, Total)
- [ ] Refresh LinkedIn page
- [ ] Verify previously commented posts show "✓ Commented"
- [ ] Try to generate comment on already-commented post
- [ ] Verify button is disabled/grayed out

---

## 🐛 Troubleshooting Checklist

### If buttons don't appear:
- [ ] Refresh LinkedIn page
- [ ] Wait 2-3 seconds after page load
- [ ] Open browser console (F12) and check for errors
- [ ] Verify extension is enabled in `chrome://extensions/`
- [ ] Check if settings are configured (API key present)

### If API errors occur:
- [ ] Verify API key is correct (copy/paste again)
- [ ] Test API key in settings page
- [ ] Check OpenRouter credits or Gemini quota
- [ ] Try a different model (OpenRouter users)
- [ ] Check browser console for specific error messages

### If sidebar doesn't appear:
- [ ] Click button again
- [ ] Check if there's a console error (F12)
- [ ] Reload the extension: `chrome://extensions/` → Refresh icon
- [ ] Rebuild: `npm run build`

### If styles look broken:
- [ ] Rebuild the extension: `npm run build`
- [ ] Reload in Chrome
- [ ] Check if LinkedIn updated their UI

---

## ✨ Success Criteria

You're ready to use the extension when:

- ✅ "✨ Generate Comment" buttons appear on all LinkedIn posts
- ✅ Clicking generates a comment and shows sidebar
- ✅ Comments can be edited and copied
- ✅ Reply generation works on comment threads
- ✅ Stats are tracked correctly in popup
- ✅ Previously commented posts are marked
- ✅ API key works without errors

---

## 🎉 All Done!

If you've checked everything above, you're all set!

### What's Next?

- **Daily Use**: Visit LinkedIn and engage with posts using AI
- **Customize**: Experiment with different providers and models
- **Iterate**: Use regeneration to perfect your comments
- **Track**: Monitor your stats in the popup

### Pro Tips:

1. **Best Models** (OpenRouter):
   - `openai/gpt-3.5-turbo` - Fast and cheap
   - `openai/gpt-4` - Best quality
   - `anthropic/claude-3-haiku` - Great balance

2. **Regeneration Feedback**:
   - "make it 1 sentence"
   - "add a relevant question"
   - "more enthusiastic tone"
   - "focus on [specific aspect]"

3. **Image Analysis**:
   - Works best with Gemini
   - Comments will reference visual elements
   - Great for infographics and charts

---

**Enjoy your AI-powered LinkedIn engagement!** 🚀✨

*Having issues? Check `BUILD_INSTRUCTIONS.md` for detailed troubleshooting.*
