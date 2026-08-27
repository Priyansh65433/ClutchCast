# ClutchCast ⚡

> AI-powered real-time commentary for BGMI streamers and tournament organisers — no human commentator, no game API, no second screen.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-clutchcast.vercel.app-brightgreen?style=flat-square)](https://clutchcast.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Priyansh65433%2FClutchCast-black?style=flat-square&logo=github)](https://github.com/Priyansh65433/ClutchCast)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)

---

## 🎮 What Is ClutchCast?

ClutchCast is a **B2B SaaS platform** that delivers fully automatic AI commentary for live BGMI (Battlegrounds Mobile India) gameplay.

The system watches your stream through **computer vision** (no game API, no screen-capture agent), detects real-time events — kills, knocks, zone moves, vehicle entries, squad wipes — and generates **voiced, contextual commentary** in under **3 seconds**, routed to any device the streamer or organiser chooses.

**Target users:**
- 🎯 Solo BGMI streamers who can't split focus between playing and entertaining
- 🏆 Small tournament organisers who can't afford human commentators (₹3,000–₹15,000/session)
- 📺 Esports platforms and orgs running multi-table LAN events

---

## 🔥 Why ClutchCast Matters

| The Old Way | With ClutchCast |
|---|---|
| Manual commentary → split focus | AI watches the game, you play your best |
| Dead air → viewer drop-off | Every event is called — silence eliminated |
| Human caster ₹3k–₹15k per session | ₹399/month, unlimited hours |
| Requires game API or OBS plugin | Works from any RTMP/OBS stream |
| Setup takes hours | Connect in 5 minutes |
| Commentary sounds generic | BGMI-specific phrasing, map callouts, caster vocabulary |

---

## ✨ Core Features

### 🔍 Visual Event Detection — "The Eyes"
Computer vision processes every stream frame in real time. It detects:
- Kill feed events (kills, knocks, revives)
- Zone timer warnings and shrink movements
- Vehicle entries and exits
- Squad wipes and final circle events
- Headshot and grenade indicators

No game API required. No screen-capture agent. Reads the same frames your viewers see.

### 🧠 Context & Narrative Layer
A match-state model runs alongside the vision layer. It tracks:
- Live squad count (per team)
- Kill streak and momentum
- Zone progression stage
- Player movement patterns

This ensures commentary never repeats and always sounds contextually aware — not just event-triggered.

### 🎙️ Commentary Generation — "The Voice"
A **BGMI-trained LLM** turns detected events + match context into commentary lines:
- Uses real BGMI map callouts (Pochinki, Mylta, Georgopol, etc.)
- Understands squad dynamics and rotation logic
- Phrased like a real caster — not a status readout
- 5 commentary styles: Hype, Tactical, Casual, Esports, Regional

### 🔊 Text-to-Speech with Emotion Matching
High-fidelity TTS with adaptive pacing:
- **Excited** tone on clutch moments and multi-kills
- **Urgent** tone on zone warnings
- **Calm, analytical** tone on rotations and early game

### 📱 Overlay & Delivery — Any Device
Commentary audio routes simultaneously to:
- 📱 Phone speaker (streamer/observer)
- 🖥️ OBS overlay (stream audio)
- 🖥️ Observer monitor
- 💡 Arena LED display (for LAN events)

### 🔄 Monitoring & Feedback Loop
ClutchCast tracks detection accuracy and commentary relevance per session. The model self-improves automatically — accuracy increases over time without manual retraining.

---

## 💰 Pricing

| Plan | Price | Free Trial | Best For |
|---|---|---|---|
| **Starter** | ₹399/month | 7 days | Solo BGMI streamers |
| **Growth** | ₹699/month | 14 days + setup call | Daily streamers, small tournament orgs |
| **Enterprise** | Contact Us | Custom | Esports orgs, platforms, LAN events |

No credit card required to start. Cancel anytime.

---

## 🏗️ How It Works — 7 Steps

```
STREAM CAPTURE → EVENT DETECTION → CONTEXT MODEL → LLM GENERATION → TTS VOICE → DEVICE OUTPUT → FEEDBACK LOOP
```

| Step | Name | What happens |
|---|---|---|
| 01 | **Capture the Live Stream** | Connects to your OBS/RTMP stream in one click — no plugins needed |
| 02 | **Visual Event Detection** | Computer vision scans every frame: kills, knocks, zones, vehicles |
| 03 | **Context & Narrative Layer** | Match state model tracks squad count, zone stage, momentum |
| 04 | **Commentary Generation** | BGMI-trained LLM writes contextual, caster-style commentary lines |
| 05 | **Text-to-Speech** | High-fidelity TTS with emotion-matched pacing and tone |
| 06 | **Overlay & Delivery** | Audio routes to phone, OBS, monitor, or LED display simultaneously |
| 07 | **Monitoring & Feedback Loop** | Self-improves accuracy across sessions automatically |

---

## 🖥️ Tech Stack (Landing Page)

| Technology | Version | Role |
|---|---|---|
| [React](https://react.dev) | 18 | UI framework |
| [Vite](https://vitejs.dev) | 5 | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com) | v4.3.3 | Utility styling |
| [Lucide React](https://lucide.dev) | Latest | Icon library |
| [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) | 700 | Display headlines (editorial style) |
| [Inter](https://rsms.me/inter/) | 400–600 | Body text |
| [JetBrains Mono](https://jetbrains.com/mono) | 400 | Labels, tags, technical meta |

---

## 🎨 Design System

The landing page is built on the **Dayos brutalist editorial** design language:

| Token | Value | Usage |
|---|---|---|
| Canvas | `#e5e5e5` | Page background |
| Ink | `#000000` | Primary text, inverted sections |
| Card | `#ffffff` | Content card surfaces |
| Mint | `#d1ffca` | Accent tags, icon circles, CTA highlights |
| Volt | `#fff100` | Micro accent dots |
| Graphite | `#2f2f2f` | Footer dark band |

**Typography:** Barlow Condensed 700 at `clamp(64px, 10vw, 130px)` with `0.9` line-height for display headings.

**Cards:** Flat — zero box-shadows. Depth comes from surface color contrast (canvas → white card → black inverted block).

**Radius:** 24–32px cards · 48px nav pill · 64px tag pills · 8px buttons

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- npm (or pnpm / yarn)

### 1. Clone the repo

```bash
git clone https://github.com/Priyansh65433/ClutchCast.git
cd ClutchCast
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start dev server

```bash
npm run dev
```

Opens at **http://localhost:3000**

### 4. Build for production

```bash
npm run build
```

Output goes to `dist/`.

### 5. Deploy to Vercel

```bash
# Install Vercel CLI (one-time)
npm install -g vercel

# Deploy to production
vercel --prod --yes
```

---

## 📁 Project Structure

```
clutchcast/
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Floating pill nav · night-mode toggle · mobile hamburger
│   │   ├── Hero.jsx            # Brutalist editorial hero + 4-scene animated ProductStory
│   │   ├── ProblemSolution.jsx # Pain cards (black inverted) + solution grid (canvas)
│   │   ├── HowItWorks.jsx      # All 7 steps in black inverted section
│   │   ├── Pricing.jsx         # 3-tier pricing (Starter/Growth/Enterprise)
│   │   └── Footer.jsx          # Inverted CTA + dark footer with email subscribe
│   │
│   ├── App.jsx                 # Root · night-mode state · scroll-reveal observer
│   ├── index.css               # Tailwind v4 + Dayos tokens + responsive grids
│   └── main.jsx                # React 18 entry point
│
├── index.html                  # HTML shell · Google Fonts imports
├── package.json
├── vite.config.js              # Vite + @tailwindcss/vite plugin
└── .gitignore
```

---

## 🌙 Light / Dark Mode

The **☀️/🌙 button** in the navbar toggles between:

| Mode | Background | Text | Accent |
|---|---|---|---|
| **Light** (Dayos editorial) | `#e5e5e5` warm canvas | `#000000` | `#d1ffca` mint |
| **Dark** (gaming theme) | `#080608` near-black | `#ffffff` | `#d1ffca` mint |

Preference is saved to `localStorage` (`cc-night` key) and persists across sessions.

---

## 🤝 Contributing

Pull requests welcome. For major changes, open an issue first.

```bash
# Fork → clone → create branch
git checkout -b feature/your-feature

# Make changes → commit
git commit -m "feat: describe your change"

# Push → open PR
git push origin feature/your-feature
```

---

## 📄 License

MIT © 2026 ClutchCast

---

<div align="center">

Built with ⚡ by [Priyansh65433](https://github.com/Priyansh65433)

**[Live Demo](https://clutchcast.vercel.app)** · **[Report Bug](https://github.com/Priyansh65433/ClutchCast/issues)** · **[Request Feature](https://github.com/Priyansh65433/ClutchCast/issues)**

</div>
