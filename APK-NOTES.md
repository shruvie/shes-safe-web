# The Android download

The site serves `public/downloads/shes-safe.apk` from both the hero button and
the download section. `APK_URL` and `APK_SIZE` at the top of `src/App.jsx`
point at it — update `APK_SIZE` whenever you replace the file.

## What is currently there

A **debug** build, 117 MB. It installs and runs, so the download works, but for
a public release you want a signed release build instead:

```bash
cd ../shez_safe
flutter build apk --release
cp build/app/outputs/flutter-apk/app-release.apk \
   "../she's safe/shes-safe-web/public/downloads/shes-safe.apk"
```

A release build is roughly a third of the size, runs at full speed, and drops
the debug banner. Splitting per ABI (`--split-per-abi`) cuts it further, but
then you need one download per architecture.

## Hosting

- Serve `.apk` as `application/vnd.android.package-archive`. `vite.config.js`
  does this for `npm run dev` and `npm run preview`; your host needs its own
  rule (Netlify `_headers`, Nginx `types`, etc.).
- **GitHub Pages will reject this file** — its hard limit is 100 MB per file.
  Use Netlify, Vercel, Cloudflare Pages, or link the APK from a GitHub
  Release instead of committing it.
- Consider keeping the APK out of git (`public/downloads/*.apk` in
  `.gitignore`) and uploading it at deploy time — 117 MB binaries make a
  repository painful to clone.

## When the stores go live

Replace the two "Coming soon" tiles in the `stores` block of `src/App.jsx`
with real Play Store and App Store links.
