# Naan

> **Naan ara és dins de Meh OS.** Des del 26 de desembre de 2026, els xats, les trucades i els contactes de Naan són una sola app de [Meh OS](https://mehillana.github.io/mehillana/os/), amb la mateixa xarxa xifrada de punta a punta i en català, anglès i castellà. Aquest repositori es queda com a arxiu del codi de la Naan antiga; la web [mehillana.github.io/naan](https://mehillana.github.io/naan/) porta a Meh OS.

A modern, glassmorphism browser chat application built with React, TypeScript, and Tailwind CSS — designed to work both as a **single self-contained HTML file** on any static web server (with zero backend required) and with its own Node.js WebSocket server for private real-time chat.

🌐 **[mehillana.github.io/naan](https://mehillana.github.io/naan/)**

---

## Key Features

- **Direct Real-Time Cross-Device Chat**
  - **Static Hosting (`E2EE Relay`)**: Automatically detects static environments (no Node backend required) and connects over WebSockets using **SHA-256 derived topics** and **256-bit AES-GCM (Web Crypto)** room encryption.
  - **Self-Hosted WebSocket Mode**: Automatically switches to the built-in `/ws` Express + `ws` server when running on Node.js (or any custom WebSocket URL configured in room settings).
  - **Instant Room Invites**: Share a 6-character room code or `?room=CODE` invite link to sync participants, online presence, typing indicators, messages, polls, and checklists live.
- **Clean Workspace & Contacts Management**
  - Starts completely clean with **zero predefined contacts or groups**.
  - Add contacts by `@username` or unique ID, search across contacts, mark favorites, edit your own profile, and launch direct chats.
- **Rich Messaging & Productivity**
  - **Formatting & Media**: Markdown toolbar (bold, italic, inline code, code blocks, quotes, links), file attachments, voice notes, and an interactive drawing/sketch whiteboard.
  - **Interactive Content**: Single/multi-choice live polls, shared checklists, custom stickers, visual effects (confetti, sparkle), replies, edits, pins, emoji reactions, and starred/bookmarked messages.
  - **Local Sync & Export**: Persistent local storage via **IndexedDB**, instant multi-tab sync via **BroadcastChannel**, encrypted `#sync=` sharing packets, and standalone HTML chat archive exports.
- **6 Glassmorphism Themes**
  - **Aurora Cobalt**, **Sunset Coral**, **Jade Breeze**, **Sapphire Night**, **Amethyst Cosmos**, and **Slate Glass** (light and dark modes) with smooth Framer Motion transitions and `Mona Sans` / `Plus Jakarta Sans` / `JetBrains Mono` typography.
- **7 Languages with Automatic RTL**
  - Switch live between **Catalan**, **Spanish**, **English**, **Portuguese**, **German**, **Chinese**, and **Arabic** (with automatic `RTL` layout direction).

---

## Publishing

The app lives in the `naan/` folder. Vite inlines all JS and CSS into a single file (`base: './'`):

```bash
cd naan
npm install
npm run build
```

- **Static server:** upload the generated `dist/index.html` to any web server and it works out of the box, using the encrypted relay for live chat.
- **Own server (recommended):** run `NODE_ENV=production npm start` to serve the app together with the private WebSocket server at `/ws`. This is how it will run on the /mehillana home server.

---

## Running Locally (Optional Full-Stack Server)

Requirements: **Node.js 20+**

```bash
# Install dependencies
cd naan
npm install

# Start the development server + WebSocket backend on http://localhost:3000
npm run dev
```

Other useful scripts:

```bash
# Type-check with TypeScript
npm run lint

# Build single-file production bundle (dist/index.html)
npm run build

# Start production Node + WebSocket server
npm start

# Run unit tests
npx tsx --test src/utils/chatLogic.test.ts src/utils/mqttRelay.test.ts src/i18n/translations.test.ts
```

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), Lucide Icons
- **Crypto & Storage**: Web Crypto API (AES-GCM & SHA-256), IndexedDB, BroadcastChannel
- **Realtime**: Pure-TypeScript MQTT 3.1.1 over WSS relay + Node.js Express & `ws` WebSocket server
- **Bundler**: Vite (single-file HTML inline build)
