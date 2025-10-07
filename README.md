# ✨ LinkedIn Comment Helper

AI-powered Chrome extension that generates professional, contextual comments for LinkedIn posts and replies.

## 🎯 Features

- 🤖 **AI-Generated Comments**: Click a button to generate thoughtful comments on any LinkedIn post
- 💬 **Smart Replies**: Generate contextual replies to comments with full thread awareness
- 🖼️ **Image Analysis**: Analyze images in posts (Gemini only)
- 🔄 **Regeneration**: Refine comments with custom feedback
- 📊 **History Tracking**: Track your engagement and prevent duplicate comments
- 🔌 **Multi-Provider**: Support for OpenRouter (GPT-4, Claude, etc.) and Google Gemini

## 🚀 Quick Start

**Get started in 5 minutes!** See **[QUICK_START.md](QUICK_START.md)**

### Installation Summary

1. `npm install`
2. Create icons in `assets/icons/` (see `assets/icons/README.md`)
3. `npm run build`
4. Load `dist/` folder in Chrome (`chrome://extensions/`)
5. Get API key from [OpenRouter](https://openrouter.ai/keys) or [Gemini](https://aistudio.google.com/app/apikey)
6. Configure in extension settings
7. Visit LinkedIn and start commenting!

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - 5-minute setup guide ⚡
- **[SETUP_CHECKLIST.md](SETUP_CHECKLIST.md)** - Step-by-step checklist ✅
- **[BUILD_INSTRUCTIONS.md](BUILD_INSTRUCTIONS.md)** - Detailed build & troubleshooting 🔧
- **[FILE_STRUCTURE.md](FILE_STRUCTURE.md)** - Complete file structure 📂
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - Feature overview 📝
- **[implementation-plan.md](implementation-plan.md)** - Technical plan 🏗️

## 🛠️ Development

```bash
# Install dependencies
npm install

# Development mode (watch)
npm run dev

# Production build
npm run build

# Clean build artifacts
npm run clean
```

## 🎨 Tech Stack

- TypeScript
- Chrome Extension Manifest V3
- Webpack
- OpenRouter API / Google Gemini API
- Chrome Storage API

## 📋 Requirements

- Node.js 16+
- Chrome Browser
- API key from OpenRouter or Google Gemini

## 🔒 Privacy

- All data stored locally in Chrome storage
- No data sent to third parties except LLM providers
- API keys stored securely
- No tracking or analytics

## 📝 License

MIT

---

**Made with ❤️ for LinkedIn power users**
