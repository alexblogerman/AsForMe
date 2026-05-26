# AS FOR ME

**Stop scrolling. Start talking.**

AI-powered conversation card game — landing page + playable web prototype.

## Live demo

After deploy on [Vercel](https://vercel.com): open `/play` for the game.

Local:

- Landing → [http://localhost:3000](http://localhost:3000)
- Game → [http://localhost:3000/play](http://localhost:3000/play)

## Quick start

```bash
npm install
npm run dev
```

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Project structure

```
app/
  page.tsx          # landing
  layout.tsx
  play/page.tsx     # game app
components/
  app/PlayApp.tsx   # game UI
  Hero.tsx          # landing sections…
lib/
  packs.ts          # card decks
  game.ts           # shuffle, remix
public/
  manifest.json     # PWA (Add to Home Screen)
```

## License

Private prototype — all rights reserved.
