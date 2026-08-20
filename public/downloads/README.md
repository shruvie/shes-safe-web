# Put the release APK here

The download button on the site points at `/downloads/shes-safe.apk`.

Build and drop a **signed release** build in this folder:
 
```bash
cd ../shez_safe
flutter build apk --release
cp build/app/outputs/flutter-apk/app-release.apk \
   "../she's safe/shes-safe-web/public/downloads/shes-safe.apk"
```

Do not ship `app-debug.apk` — it is ~185 MB, unsigned, and debuggable.

Once the Play Store and App Store listings are live, swap the two
"Coming soon" tiles in `src/App.jsx` for real store links (the `stores`
block inside the `#get` section) and change `APK_URL` at the top of the
file if you host the APK elsewhere.
