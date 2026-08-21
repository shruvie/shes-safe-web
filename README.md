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

1. Swap the current debug APK for a signed release build — see
   [APK-NOTES.md](./APK-NOTES.md), which also covers the `.apk` MIME type and
   why GitHub Pages will not host a file this size.
2. Replace the two "Coming soon" store tiles with real store links once the
   listings are published.
3. Optional: the onboarding PNGs total ~5 MB. Converting them to WebP would
   cut most of that.
