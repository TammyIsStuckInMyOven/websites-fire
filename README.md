# Abdullah Al Zubaidi

[Visit my portfolio](https://abdullah.idwhatname.workers.dev/)

I study biological sciences at the University of Calgary. This is where I keep my web projects, teaching experience, coursework and contact links.

[![The portfolio in dark mode with an ivory and gold butterfly beside the project list](public/portfolio.png)](https://abdullah.idwhatname.workers.dev/)

## Follow the butterfly

A DNA helix breaks into 5,200 particles. They gather at a single dot, unfold into a butterfly and scatter into a flock. One butterfly picks up the little `(=^･ω･^=)` above my name, takes it to a paper boat and brings it home. Try clicking the cat while it’s on the boat.

The 33-second loop starts automatically on every visit, even with reduced motion enabled. Choose **Pause** to freeze the animation and **Play** to resume from the same spot. Expand the animation to jump to a scene, then press **Escape** to return to the page.

## How it works

- [PortfolioPage.tsx](src/PortfolioPage.tsx) holds the page content, theme switch and interactive neko.
- [art.ts](src/motion/art.ts) draws the wing patterns and folded paper on small offscreen canvases. [particles.ts](src/motion/particles.ts) samples the artwork once and assigns each particle a path.
- [scene.ts](src/motion/scene.ts) projects the wings onto a 2D canvas and moves the actual neko button. Its place in the header stays reserved so the text never shifts.
- [PortfolioScene.tsx](src/motion/PortfolioScene.tsx) loads the animation separately from the React page. [playback.ts](src/motion/playback.ts) keeps the clock independent of clicks, theme changes and React renders.

## Run locally

Use Node.js 26 and npm.

```sh
npm ci
npm run dev
```

To check TypeScript, build with Vite and preview the production files locally, run

```sh
npm run build
npm run preview
```

## Deploy

Cloudflare Workers serves the static files in `dist/`. The Worker name and asset directory are in [wrangler.toml](wrangler.toml). With Wrangler signed in to the account that owns the `abdullah` Worker, run

```sh
npm run build
npx wrangler@4 deploy
```

After deploying, check the [live site](https://abdullah.idwhatname.workers.dev/) in both themes at desktop and phone widths. In the expanded view, choose **Neko** to watch the pickup or **Boat** to see the landing.
