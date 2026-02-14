<div align="center">

# Formula Translator Extension

**Browser extension that explains complex Excel formulas in plain English and generates formulas from natural language descriptions.**

![Chrome Extension Manifest V3](https://img.shields.io/badge/Chrome%20Extension%20Manifest%20V3-333?style=flat-square) ![LLM API (Claude/GPT-4)](https://img.shields.io/badge/LLM%20API%20(Claude%2FGPT--4)-333?style=flat-square) ![Google Sheets API](https://img.shields.io/badge/Google%20Sheets%20API-333?style=flat-square) ![content scripts](https://img.shields.io/badge/content%20scripts-333?style=flat-square)
![AI Powered](https://img.shields.io/badge/AI-Powered-blueviolet?style=flat-square)
![Type](https://img.shields.io/badge/Type-Browser%20Extension-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-12%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Nested spreadsheet formulas become unreadable cryptic strings, and writing advanced calculations requires memorizing complex syntax.

## Who Is This For?

Financial analysts, operations managers, and spreadsheet power users working in Google Sheets or Excel Online

## Features

- **Hover over any formula cell to see a human-readable breakdown of each nested function's purpose and intermediate values**
- **Natural language input box where users describe calculations and get the correct formula syntax auto-inserted into cells**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Chrome Extension Manifest V3 | Core dependency |
| LLM API (Claude/GPT-4) | Core dependency |
| Google Sheets API | Core dependency |
| content scripts | Core dependency |
| Kimi K2.5 (NVIDIA) | AI/LLM integration |

## Getting Started

### Prerequisites

- Google Chrome or any Chromium-based browser
- Developer mode enabled in chrome://extensions

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-formula-translator-extens.git
cd mvp-formula-translator-extens
```

2. Open Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** (toggle in top-right)
4. Click **Load unpacked** and select the project folder
5. The extension icon will appear in your toolbar

## Usage Guide

### Core Workflows

**1. Hover over any formula cell to see a human-readable breakdown of each nested function's purpose and intermediate values**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Natural language input box where users describe calculations and get the correct formula syntax auto-inserted into cells**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

### AI Features

This app uses **Kimi K2.5** via NVIDIA API for intelligent processing.

To use AI features, add your NVIDIA API key:
```bash
# Create .env.local file
echo "NVIDIA_API_KEY=nvapi-your-key" > .env.local
```

Get a free API key at [build.nvidia.com](https://build.nvidia.com)


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ⚠️ Needs attention |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ⚠️ Needs attention |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 12/14**

## Project Structure

```
├── manifest.json         # Extension manifest (V3)
├── popup.html            # Extension popup UI
├── popup.js              # Popup logic
├── popup.css             # Popup styles
├── background.js         # Service worker
└── icons/                # Extension icons
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [Openclaw MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/Openclaw)** — an AI-powered system that discovers real user needs and ships working software.

</div>
