# Enchanted Garden — Anti-Gravity Wedding Invitation

A cinematic, scroll-reactive digital wedding invitation with an anti-gravity motion design aesthetic. Built with React + TypeScript on Vite, animated with GSAP ScrollTrigger and Framer Motion, and paired with a Remotion-rendered video composition and 12 generated scene videos.

## ✨ Highlights

- Full-screen cinematic scroll experience across 12 generated scene videos (enchanted garden, floral arch, ceremony aisle, fairytale reveal…)
- Anti-gravity floating motion design powered by GSAP ScrollTrigger + Framer Motion
- Remotion video composition (`src/remotion`) rendered to a single feature film for in-page playback
- Background soundtrack with play/pause control
- RSVP capture and responsive, mobile-first layout

## 🛠 Tech Stack

- **React 18 + TypeScript** — UI
- **Vite 5** — dev server and build
- **Tailwind CSS 3** — styling
- **GSAP 3 + Framer Motion 11** — scroll-driven and UI animation
- **Remotion 4** — video composition and MP4 rendering

## 📁 Project Structure

```
├── public/
│   ├── video/          # Rendered feature film (in-page player download)
│   ├── videos/         # 12 cinematic scene videos
│   └── audio/          # Soundtrack (mp3/wav)
├── scripts/            # Asset generation helpers
├── src/
│   ├── components/     # Scene components, RSVP modal, Remotion player modal
│   ├── remotion/       # Remotion composition entry
│   └── motion/         # Scroll timeline orchestration
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── remotion.config.ts
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Production build
npm run build

# Preview the production build
npm run preview
```

### Video rendering (Remotion)

```bash
# Preview the video composition in the Remotion studio
npm run remotion:preview

# Render the feature film to out/
npm run remotion:render
```

## 📦 Deployment

Optimized for Vercel — `vercel.json` and Vercel ignore rules are included. Push to GitHub and import the repo in Vercel, or run `vercel` from the project root.