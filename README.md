# ✨ For Methini Rai — a cinematic birthday experience

A premium, interactive, mobile-first birthday website built as a scroll-through story:
secret intro → cinematic reveal → friendship cards → typewriter notes → memory
constellation → floating memories → gift box → personal letter → birthday reveal.

Built with **React + Vite + Tailwind CSS v4 + Framer Motion + Lucide icons**.
No photos needed — everything is typography, particles, light and motion.
Background music is generated live with Web Audio (no audio files required).

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Personalize

- **The letter** — open `src/lib/letter.js` and replace the paragraphs with your own
  message. It renders in handwriting style.
- **Constellation notes** — edit the `STARS` array in `src/components/Constellation.jsx`.
- **Memory cards** — edit the `CARDS` array in `src/components/FriendshipMemories.jsx`.
- **Palette & fonts** — theme tokens live in `src/index.css` (`@theme` block).

## Controls

- `M` key or the corner button toggles the generated ambient music.
- "Replay The Surprise" restarts the whole experience from the top.