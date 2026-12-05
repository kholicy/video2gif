# Video to GIF

A browser-based video-to-GIF converter. Everything runs locally — your video never leaves your device.

**Live demo:** `https://kholicy.github.io/video2gif/`

---

## Features

- Convert MP4 / WebM / MOV clips to GIF in the browser
- Crop black bars automatically
- Adjustable start time, duration, frame rate, width, and color count
- Smart mode selection: real-time sampling (accurate) or fast seek (quicker)
- Works offline as a PWA after first visit

---

## Tips

- **Keep clips short.** GIF size grows fast — 2–5 seconds is usually enough.
- **10–12 fps is plenty.** Higher frame rates add size with little visible gain.
- **Width 360–640px is the sweet spot.** Smaller looks blurry; larger bloats the file.
- **Remove black bars first.** Use the built-in detector before generating.
- **Short clips + high FPS can stutter.** For clips under 3s, stick to 10–12 fps.
- **Stuck on a weird video?** Open "Advanced Options" and try forcing a different mode.
- **First visit needs internet.** After that, the app works offline.

---

## Changelog

### v2

**Performance**
- GIF encoder now loads only when you click "Generate GIF"
- Encoding runs in a Web Worker, keeping the page responsive

**New Features**
- Manual mode selection under "Advanced Options" (defaults to Auto)
- Live width recommendations (360–640px) with warnings for too small / too large
- FPS warning for clips under 3s
- Unified suggestion panel: size, frames, duration, and estimated file size together

**UX**
- Clearer help text for width, FPS, and advanced options
- Contextual hints when a manually chosen mode may not fit

### v1
- Initial release: video to GIF, black-bar detection, parameter controls
