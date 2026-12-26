# CHANDAN.OS

A responsive engineering portfolio built with React, TypeScript and Vite. Its default visual direction follows the supplied liquid-glass reference: a light spatial desktop bar, translucent navigation rail, frosted panels and soft ambient color. The homepage features a lightweight CSS engineering sphere with mouse-responsive depth and links orbiting to portfolio sections; it avoids a WebGL dependency and respects reduced-motion preferences. A midnight-glass theme remains available from the navigation rail.

## Development

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production site builds to `dist/`. Hash-based page navigation supports direct links and browser refresh on GitHub Pages. The Vite base path is configured for the `CHANDAN-OS` repository.

## Content and assets

- Portfolio content is maintained in `src/data.ts`.
- The supplied resume PDF is served from `public/resume.pdf`.
- Missing product links, screenshots and social profile URLs are identified as unavailable rather than fabricated.
- The Contact form creates an email draft using `mailto:`; it does not transmit form data to a server.

## Live portfolio

The portfolio is live at [https://chandansingh5.github.io/CHANDAN-OS/](https://chandansingh5.github.io/CHANDAN-OS/).

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys `dist/` from `main` to GitHub Pages.
