# Iterate

Pick any element on a webpage, redesign it with AI, and export the code to your coding agent.

## Features

- **Element Picker** — DevTools-style inspector with hover highlight and element info tooltip
- **AI Redesign** — Send selected elements to GPT or Gemini for live redesign
- **Live Preview** — See changes applied instantly on the page
- **Export Options** — Copy raw code (HTML/CSS, React, or Tailwind) or an AI-agent-ready prompt with full element context
- **Revert** — Undo any redesign with one click
- **Multi-Provider** — Supports OpenAI and Google Gemini

## Install

1. Clone this repo
2. Open `chrome://extensions` in Chrome
3. Enable **Developer mode** (top right)
4. Click **Load unpacked** and select this folder

## Usage

1. Click the extension icon and enter your API key (OpenAI or Gemini)
2. Click **Show Panel on Page** — a floating panel appears
3. Click **Pick an Element** and click any element on the page
4. Type a redesign prompt and click **Redesign**
5. Click **Export** for raw code, or use the dropdown for **Copy for AI Agent** — a structured prompt your coding assistant can use to apply the change to your codebase

## Export for AI Agent

The AI-agent export includes:
- Target element selector and DOM path
- Original HTML
- Redesigned code
- Instructions for your coding agent to locate and replace the element
