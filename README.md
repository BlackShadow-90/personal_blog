# Personal Blog Scaffold (Parcel)

This repository provides a minimal front‑end scaffold for a personal blog powered by Parcel. It includes multiple HTML pages, a shared CSS stylesheet, a JS entry file, and an images folder, with builds emitted to `dist/`.

## Structure

```
personal-blog/
├── src/
│   ├── html/
│   │   ├── index.html
│   │   ├── about.html
│   │   ├── sitemap.html
│   │   └── 404.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── images/
├── dist/          # Generated automatically by Parcel
├── package.json
└── README.md
```

## Prerequisites
- Node.js 18+ and npm

## Setup

```bash
npm install
```

## Development

Runs a local dev server with hot reload. All four HTML entry points are served.

```bash
npm run dev
```

Parcel will output to `.parcel-cache/` and serve files from memory. If you need a physical build, use the command below.

## Build

Produces a production build in `dist/` with content‑hashed assets and relative `public-url` suitable for static hosting (e.g., GitHub Pages).

```bash
npm run build
```

## Clean

```bash
npm run clean
```

## Notes
- Edit styles in `src/css/style.css` and JavaScript in `src/js/main.js`.
- Add images to `src/images/`. The `.gitkeep` file ensures the directory is tracked.
- You can add more pages in `src/html/` and include the shared CSS/JS using the existing relative paths.

# Personal Blog Scaffold (Parcel)

This repository provides a minimal front‑end scaffold for a personal blog powered by Parcel. It includes multiple HTML pages, a shared CSS stylesheet, a JS entry file, and an images folder, with builds emitted to `dist/`.

## Structure

```
personal-blog/
├── src/
│   ├── html/
│   │   ├── index.html
│   │   ├── about.html
│   │   ├── sitemap.html
│   │   └── 404.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── images/
├── dist/          # Generated automatically by Parcel
├── package.json
└── README.md
```

## Prerequisites
- Node.js 18+ and npm

## Setup

```bash
npm install
```

## Development

Runs a local dev server with hot reload. All four HTML entry points are served.

```bash
npm run dev
```

Parcel will output to `.parcel-cache/` and serve files from memory. If you need a physical build, use the command below.

## Build

Produces a production build in `dist/` with content‑hashed assets and relative `public-url` suitable for static hosting (e.g., GitHub Pages).

```bash
npm run build
```

## Clean

```bash
npm run clean
```

## Notes
- Edit styles in `src/css/style.css` and JavaScript in `src/js/main.js`.
- Add images to `src/images/`. The `.gitkeep` file ensures the directory is tracked.
- You can add more pages in `src/html/` and include the shared CSS/JS using the existing relative paths.

---

## Deploying to GitHub Pages (and showing 404 for invalid URLs)

GitHub Pages will automatically serve your `404.html` when a URL is invalid, as long as `404.html` is at the root of the published site. This repo already includes `src/html/404.html`, and the build process emits a `dist/404.html`. Because the build uses `--public-url ./`, asset paths are relative and work on project pages.

You can deploy in either of the following ways:

### Option A — Use a `gh-pages` branch (recommended)
1. Build the site:
   ```bash
   npm run build
   ```
2. Create (or update) a `gh-pages` branch that contains only the contents of `dist/`:
   ```bash
   git checkout --orphan gh-pages
   git rm -rf .
   cp -r dist/* .
   git add .
   git commit -m "Deploy"
   git push -u origin gh-pages --force
   ```
3. In your repository settings on GitHub, go to Pages and set the source to "Deploy from a branch" → `gh-pages` branch → root (`/`).
4. Wait a minute for publishing to complete, then visit your site. To verify 404 behavior, try a fake path like `/this-page-does-not-exist` — you should see your 404 page.

### Option B — Serve from `docs/` on the `main` branch
1. Build directly into `docs/` (one-time or via a temporary command):
   ```bash
   npx parcel build src/html/index.html src/html/about.html src/html/sitemap.html src/html/404.html --dist-dir docs --public-url ./
   ```
2. Commit and push `docs/`:
   ```bash
   git add docs
   git commit -m "Build site for GitHub Pages"
   git push
   ```
3. In GitHub → Pages, set source to `main` branch → `/docs` folder.
4. Test a non‑existent URL path; it should render `404.html`.

### Notes about local development
- Parcel’s dev server returns its own 404 in development. That’s normal. The custom `404.html` is visible in the production build or when you open `dist/404.html` directly.
- For deep links (e.g., `/posts/my-article` that does not exist), GitHub Pages will return your `404.html`. When you later add real files/routes at those paths, GitHub Pages will serve those instead.
