# NotebookLM Audio Downloader

NotebookLM Audio Downloader is a personal Chrome MV3 extension I hacked together to support my own English-study workflow. NotebookLM already generates concise audio explanations, but the UI requires a lot of clicking; this extension automates the repetitive part so I can focus on listening practice.

## What It Does
- Opens NotebookLM and creates a new notebook.
- Inserts the YouTube link currently in your clipboard.
- Generates both Japanese and English audio summaries with preset prompts.
- Waits until both audio tracks finish processing, then opens each “もっと見る” menu and clicks **ダウンロード**.

## Install (Developer Mode)
1. Download or clone this repository somewhere on your machine.
2. Visit `chrome://extensions`.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and choose the project folder.

## Usage
1. Copy a YouTube URL to your clipboard.
2. Open NotebookLM in Chrome.
3. Click the extension icon to kick off the flow.
4. After both audio files finish generating, their downloads start automatically.

## Notes
- Built purely for personal study; there’s no polish or guarantee it will keep working as NotebookLM’s UI evolves.
- All selectors live in `content.js`. If Google tweaks the DOM, inspect the page and adjust the query selectors or timing.
- Runs locally in your browser—no external servers or analytics.

If you stumble upon issues or have ideas to make the automation smarter, feel free to tweak it; the codebase is tiny on purpose. Happy listening!
