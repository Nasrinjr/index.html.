# داربست فلزی فرهاد

وب‌سایت فارسی (RTL) شرکت «داربست فلزی فرهاد» با تجربه سه‌بعدی سینمایی از اجرای داربست لوله و بست.

## Stack

- **Vite 6 + React 18** — single page, full RTL.
- **Three.js / React Three Fiber** — procedural scaffolding scene (galvanized steel
  tubes, couplers, timber decks), scroll-linked camera path, generated sky
  environment and facade textures. No external 3D or HDR assets.
- **Node HTTP API** (`server/index.js`) — stores consultation requests in a JSON
  file inside the compose volume. No dependencies, no build step.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run api     # http://localhost:4000 (dev server proxies /api to it)
```

Or run the whole stack: `docker compose -f docker-compose.base44.yml up -d`.

## Structure

```
src/
  components/
    Stage.jsx              sticky scroll stage: 3D canvas + hero + scene captions
    StageFallback.jsx      static photo hero when WebGL is unavailable
    three/                 scaffold geometry, camera rig, site, generated textures
    sections/              advantages, services, about/projects, blog, contact
  data/content.js          all Persian copy in one place
  styles/                  design tokens + per-area stylesheets
public/images/             replaceable photography (services, projects, hero fallback)
public/fonts/              self-hosted Vazirmatn
server/index.js            POST /api/consultations, GET /api/health
```

## Notes

- Project photographs in `public/images/` are stock placeholders — replace the
  files (same names) with real project photos.
- The 3D stage falls back to a photographic hero when WebGL is missing or the
  visitor prefers reduced motion.
- Contact details are intentionally not invented: the site collects consultation
  requests through the form instead of publishing a phone number or address.
