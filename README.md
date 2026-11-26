# داربست فلزی فرهاد

وب‌سایت فارسی (RTL) شرکت «داربست فلزی فرهاد» برای اجرا و اجاره داربست لوله و بست.

## Stack

- **Vite 6 + React 18** — single page, full RTL.
- **Photographic hero** — a real construction photograph of a worker positioning a
  steel tube, held still behind a navy grade. No animated scene, no 3D assembly
  sequence; the only motion is a few pixels of pointer parallax on desktop.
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
    Stage.jsx              photographic hero + overlay copy
    sections/              advantages, services, about/projects, blog, contact
  hooks/
    usePhotoParallax.js    subtle pointer parallax on the hero photograph
  data/content.js          all Persian copy in one place
  styles/                  design tokens + per-area stylesheets
public/images/             replaceable photography (hero, services, projects)
public/fonts/              self-hosted Vazirmatn
server/index.js            POST /api/consultations, GET /api/health
```

## Notes

- Project photographs in `public/images/` are stock placeholders — replace the
  files (same names) with real project photos. The hero uses
  `public/images/svc-3.jpg`; keep that file name or update `src/components/Stage.jsx`.
- The site is intentionally still: sections fade in once, and nothing on the page
  animates on scroll. Pointer parallax on the hero is disabled for touch devices
  and for visitors who prefer reduced motion.
- Contact details are intentionally not invented: the site collects consultation
  requests through the form instead of publishing a phone number or address.
