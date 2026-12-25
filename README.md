# ClipStack Website

This is the website for ClipStack, a clipboard manager for Windows. It lives in its own folder so the desktop app code stays clean and separate.

## Running it on your computer

First, install the packages:

```bash
npm install
```

Then start the local server to preview the site:

```bash
npm run dev
```

To check types or make a final build for hosting:

```bash
npm run typecheck
npm run build
```

The built files will go into the `dist/` folder.

## Screenshots

The site includes clean app screenshots in `public/screenshots/`:

- `main-history.png` (1320 x 820)
- `detail-panel.png` (1320 x 820)
- `settings-backup.png` (1320 x 820)
- `quick-panel.png` (420 x 620)

You can replace any of those files with newer captures whenever you update the app.

## Updating the download link

Open `src/config/release.ts` to change the app version, release status, or download link. When `downloadUrl` is `null`, the site shows "Windows download coming soon". Once you upload a Windows installer to GitHub Releases, paste that link into `downloadUrl` and rebuild.

## Putting the site online

After running `npm run build`, upload the `dist/` folder to any static host like GitHub Pages, Cloudflare Pages, Netlify, or Vercel. Set the build command to `npm run build` and the output folder to `dist`.
