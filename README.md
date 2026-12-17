# React Chatbot Widget

A blank white webpage with a floating burgundy chat button in the bottom-left corner.
Click it to open a chat popup with a typing animation, typing indicator, and auto-scroll.
Everything runs locally: no backend, no API key, no external AI service.

## Requirements

- Node.js 18 or newer (download from https://nodejs.org, the LTS version)
- VS Code (optional, but recommended)

## Setup

Open a terminal in this project folder and run:

```bash
npm install
npm run dev
```

Then open: **http://localhost:5175**

## Other commands

- `npm run build` creates a production build in the `dist` folder.
- `npm run preview` serves the production build at http://localhost:5175.

## Customizing the demo replies

Open `src/data/demoResponses.js` and edit the `RULES` list.
Each rule has `keywords` (words that trigger it) and `reply` (one array item per line).

## Project structure

```
index.html
vite.config.js
src/
  main.jsx
  App.jsx
  index.css
  components/
    ChatWidget.jsx   (launcher, popup, messages, input)
    ChatWidget.css   (burgundy/white theme, animations, responsive styles)
    BotMessage.jsx   (one-line-at-a-time typing animation)
    ChatIcon.jsx     (SVG icons)
  data/
    demoResponses.js (demo answers)
```
