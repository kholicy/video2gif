v2 Changelog:

Video to GIF — v2

Performance

· On-demand loading: GIF encoder now loads only when you click "Generate GIF", cutting initial page weight.
· Background encoding: GIF encoding moved to a Web Worker, so the page stays responsive during generation.

New Features

· Manual mode selection: New "Advanced Options" section lets you override the auto-chosen mode (Real-time Sampling / Fast Seek). Defaults to Auto.
· Width guidance: Live recommendations for output width (360–640px) with clear warnings when too small (blurry) or too large (big file, slow encoding, upscaling).
· Short-clip FPS warning: Alerts when a clip under 3s uses a high frame rate, which can cause uneven playback on some videos.
· Unified suggestion panel: Width, FPS, frame count, and estimated file size now appear together with plain-language advice.

UX

· Help text updated to explain width, FPS, and advanced options.
· Manual mode shows a contextual hint when it may be a poor fit for the current video.
