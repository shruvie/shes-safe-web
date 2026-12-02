# She's Safe — website

Marketing and install page for the She's Safe women's safety app.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Where things live

- `src/App.jsx` — the whole page: hero, features, how-it-works, screen tour,
  download section, FAQ, footer. Copy for the slides and features is taken
  from the Flutter app (`lib/features/onboarding/onboarding_step.dart` and the
  feature pages) so the site and the app say the same things.
- `src/index.css` — palette, lifted from the app's `lib/core/theme.dart`
  (`#7B68EE` primary, `#8B7AF2` lilac, `#1E2136` night, Poppins).
- `src/App.css` — layout and components.
- `public/app/` — logo marks and the five onboarding illustrations, copied
  from `shez_safe/assets/`.
- `public/downloads/shes-safe.apk` — the build the install buttons serve.
  See [APK-NOTES.md](./APK-NOTES.md).

## Before going live

1. Set `VITE_SITE_URL` (e.g. `VITE_SITE_URL=https://shessafe.app`) when building
   for production — `vite build` pre-renders the React app into `dist/index.html`
   and uses `VITE_SITE_URL` (or Netlify/Vercel/Cloudflare Pages env URLs) to emit
   the canonical tag, `og:url`, absolute Open Graph/JSON-LD URLs, `sitemap.xml`,
   and the `Sitemap:` line in `robots.txt`.
2. Swap the current debug APK for a signed release build — see
   [APK-NOTES.md](./APK-NOTES.md), which also covers the `.apk` MIME type and
   why GitHub Pages will not host a file this size.
3. Replace the two "Coming soon" store tiles with real store links once the
   listings are published.
4. Optional: the onboarding PNGs total ~5 MB. Converting them to WebP would
   cut most of that.
