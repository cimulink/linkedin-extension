# 📂 File Structure

Complete file structure of the LinkedIn Comment Helper extension.

```
linkedin-extension/
│
├── 📄 package.json                    # NPM configuration & dependencies
├── 📄 tsconfig.json                   # TypeScript configuration
├── 📄 webpack.config.js               # Webpack build configuration
├── 📄 manifest.json                   # Chrome extension manifest
├── 📄 .eslintrc.json                  # ESLint configuration
├── 📄 .gitignore                      # Git ignore rules
│
├── 📄 README.md                       # Main documentation
├── 📄 QUICK_START.md                  # 5-minute setup guide
├── 📄 BUILD_INSTRUCTIONS.md           # Detailed build guide
├── 📄 IMPLEMENTATION_SUMMARY.md       # Feature overview
├── 📄 implementation-plan.md          # Technical plan
├── 📄 FILE_STRUCTURE.md               # This file
│
├── 📁 src/                            # Source code
│   │
│   ├── 📁 background/                 # Background service worker
│   │   └── 📄 background.ts           # Main background script (API calls, cleanup)
│   │
│   ├── 📁 content/                    # Content scripts (LinkedIn page)
│   │   ├── 📄 content.ts              # Main orchestration
│   │   ├── 📄 post-detector.ts        # Detect posts on page
│   │   ├── 📄 comment-extractor.ts    # Extract comment threads
│   │   ├── 📄 ui-injector.ts          # Inject UI elements
│   │   ├── 📄 dom-selectors.ts        # LinkedIn DOM selectors
│   │   └── 📄 reply-handler.ts        # Handle reply generation
│   │
│   ├── 📁 llm/                        # LLM integration
│   │   ├── 📄 llm-interface.ts        # Abstract LLM provider
│   │   ├── 📄 openrouter-provider.ts  # OpenRouter implementation
│   │   ├── 📄 gemini-provider.ts      # Gemini implementation
│   │   ├── 📄 prompt-builder.ts       # Prompt templates
│   │   └── 📄 provider-factory.ts     # Provider creation
│   │
│   ├── 📁 storage/                    # Chrome storage management
│   │   ├── 📄 settings-manager.ts     # User settings CRUD
│   │   └── 📄 history-manager.ts      # Comment history management
│   │
│   ├── 📁 popup/                      # Extension popup
│   │   ├── 📄 popup.html              # Popup UI
│   │   └── 📄 popup.ts                # Popup logic
│   │
│   ├── 📁 settings/                   # Settings page
│   │   ├── 📄 settings.html           # Settings UI
│   │   └── 📄 settings.ts             # Settings logic
│   │
│   ├── 📁 sidebar/                    # Comment sidebar
│   │   ├── 📄 sidebar.html            # Sidebar UI (minimal)
│   │   └── 📄 sidebar.ts              # Sidebar logic (placeholder)
│   │
│   ├── 📁 utils/                      # Utility functions
│   │   ├── 📄 crypto.ts               # SHA-256 hashing
│   │   ├── 📄 logger.ts               # Logging utility
│   │   └── 📄 validators.ts           # Input validation
│   │
│   └── 📁 types/                      # TypeScript types
│       └── 📄 index.ts                # Global type definitions
│
├── 📁 assets/                         # Static assets
│   └── 📁 icons/                      # Extension icons
│       ├── 📄 README.md               # Icon creation guide
│       ├── 🖼️ icon16.png              # [TO CREATE] 16x16 icon
│       ├── 🖼️ icon48.png              # [TO CREATE] 48x48 icon
│       └── 🖼️ icon128.png             # [TO CREATE] 128x128 icon
│
└── 📁 dist/                           # Build output (auto-generated)
    ├── 📄 manifest.json
    ├── 📄 background.js
    ├── 📄 content.js
    ├── 📄 popup.html
    ├── 📄 popup.js
    ├── 📄 settings.html
    ├── 📄 settings.js
    ├── 📄 sidebar.html
    ├── 📄 sidebar.js
    └── 📁 assets/
        └── 📁 icons/
```

---

## 📊 File Count

- **Total Files**: 35+ files
- **TypeScript Files**: 20 files
- **HTML Files**: 3 files
- **Configuration Files**: 5 files
- **Documentation**: 7 files

---

## 🔑 Key Files Explained

### Core Logic

| File | Purpose |
|------|---------|
| `src/content/content.ts` | Main entry point, orchestrates all content script logic |
| `src/background/background.ts` | Handles API calls, message passing, storage cleanup |
| `src/llm/provider-factory.ts` | Creates appropriate LLM provider based on settings |

### UI Components

| File | Purpose |
|------|---------|
| `src/popup/popup.ts` | Shows stats, links to settings |
| `src/settings/settings.ts` | User configuration interface |
| `src/content/ui-injector.ts` | Creates buttons and sidebar on LinkedIn |

### Data Management

| File | Purpose |
|------|---------|
| `src/storage/settings-manager.ts` | CRUD for user settings |
| `src/storage/history-manager.ts` | Track commented posts, auto-expire |

### LinkedIn Integration

| File | Purpose |
|------|---------|
| `src/content/post-detector.ts` | Find posts on page, handle infinite scroll |
| `src/content/comment-extractor.ts` | Extract post content and comment threads |
| `src/content/reply-handler.ts` | Handle reply button clicks |
| `src/content/dom-selectors.ts` | LinkedIn CSS selectors (may need updates) |

### LLM Providers

| File | Purpose |
|------|---------|
| `src/llm/openrouter-provider.ts` | OpenRouter API integration |
| `src/llm/gemini-provider.ts` | Google Gemini API integration (multimodal) |
| `src/llm/prompt-builder.ts` | Generate prompts for different scenarios |

---

## 🎯 Files You Need to Create

Before building, you must create:

1. **Icons** (in `assets/icons/`):
   - `icon16.png` (16x16 pixels)
   - `icon48.png` (48x48 pixels)
   - `icon128.png` (128x128 pixels)

See `assets/icons/README.md` for guidance.

---

## 🏗️ Build Output

After running `npm run build`, the `dist/` folder will contain:

- All compiled JavaScript (from TypeScript)
- All HTML files
- All assets
- manifest.json

This `dist/` folder is what you load into Chrome.

---

## 📦 NPM Scripts

Defined in `package.json`:

```json
{
  "build": "webpack --mode production",
  "dev": "webpack --mode development --watch",
  "clean": "rimraf dist"
}
```

---

## 🔄 Workflow

1. **Edit** TypeScript files in `src/`
2. **Build** with `npm run build` or `npm run dev`
3. **Load** `dist/` folder in Chrome
4. **Test** on LinkedIn
5. **Repeat**

---

**Happy coding!** 🚀
