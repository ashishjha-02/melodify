# 🎵 Melodify – Spotify-Inspired Music Streaming App

A fully featured, premium dark-theme music streaming web app built with pure HTML, CSS, and Vanilla JavaScript — no frameworks or dependencies.

---

## 📁 Folder Structure

```
melodify/
├── index.html    ← App structure and markup
├── style.css     ← Full dark theme with animations
├── script.js     ← All logic: player, search, likes, playlists
└── README.md     ← This file
```

---

## 🚀 Running Locally

**Option A — VS Code Live Server (recommended)**
1. Open the folder in VS Code
2. Install the "Live Server" extension (ritwickdey.LiveServer)
3. Right-click `index.html` → **Open with Live Server**
4. Opens at `http://127.0.0.1:5500`

**Option B — Python HTTP Server**
```bash
cd melodify
python3 -m http.server 8080
# Open http://localhost:8080
```

**Option C — Node.js**
```bash
npx serve .
```

> ⚠️ Opening `index.html` directly via `file://` may block audio due to browser security. Use a local server.

---

## 🎹 Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Play / Pause |
| `→` | Seek forward 5s |
| `←` | Seek back 5s |
| `Shift + →` | Next song |
| `Shift + ←` | Previous song |
| `↑` | Volume up |
| `↓` | Volume down |
| `M` | Mute / Unmute |
| `S` | Toggle shuffle |
| `R` | Cycle repeat mode |

---

## ✨ Features

- **Music Player** — Play, pause, skip, seek, volume, shuffle, repeat (all/one/off)
- **12 Demo Songs** — Via SoundHelix royalty-free MP3s
- **Live Search** — Filter by title, artist, album, or genre with suggestions dropdown
- **Liked Songs** — Heart any song; persisted to localStorage
- **Recently Played** — Auto-tracked history
- **Playlists** — 5 built-in + user-created playlists
- **Library** — Browse playlists, artists, albums
- **Dynamic Greeting** — Good Morning / Afternoon / Evening
- **Rotating Album Art** — Spins while playing, pauses when paused
- **EQ Visualizer** — Animated bars on player while music plays
- **Toast Notifications** — Non-intrusive action feedback
- **Mobile Responsive** — Hamburger nav, touch seek, compact player
- **Glassmorphism UI** — Dark theme, neon accents, smooth hover effects
- **Custom Scrollbar** — Styled minimal scrollbar
- **Persistent State** — Volume and liked songs survive page refresh

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--bg` | `#0a0a0f` |
| `--accent` | `#1db954` (Spotify green) |
| `--surface` | `#16161f` |
| `--text-sub` | `#a0a0b8` |
| Font | DM Sans |

---

## 📱 Responsive Breakpoints

- **Desktop** (>1024px) — Full sidebar + player
- **Tablet** (768–1024px) — Narrower sidebar
- **Mobile** (<768px) — Hamburger menu, compact player, touch-optimized
