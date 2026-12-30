# Banana Studio X — AI Content & Agent Suite (Android App)

A real installable Android app (native Java shell + bundled offline-capable web UI) inspired by the
AI Content Generator Studio, rebuilt clean from scratch with more features and no cracked/bypass code.

## What it does
- **Studio**: Text→Image, Image→Image, Mix/Fusion, Triple Compare, Batch (1–4), Video; 28+ styles, custom ratios, dual drag-and-drop/paste upload, progress, download/save.
- **Arena.ai Agent Brain (default)**: Arena (`arena-auto`, OpenAI-compatible at `api.arena.ai/v1`) powers **all** text features — Studio AI Polish, Surprise Me, Improve This, AI Agent planning, Jarvis chat, and AI Enhance. Arena is text-only, so images render via the free OVH SDXL → Pollinations chain and are labelled "Arena.ai Brain + …". Connect: Settings → Arena.ai → paste a free key from platform.arena.ai (Keys, no card) → Test Arena. Without a key the app still works via the free chain + local planner.
- **Providers (no key / no credit needed by default)**: **Free AI** automatically chains OVHcloud free SDXL (1024×1024), Pollinations Free AI (Sana-enhanced), and offline procedural art so generation always returns an image. Free OVH chat powers Jarvis and LLM Agent planning with a local planner fallback. Other providers: Cloudflare Workers AI, Gemini, OpenAI, OpenRouter, custom OpenAI-compatible endpoint, OpenCode Bridge.
- **Enhance**: Local Canvas before/after split slider, 6 presets, 7 manual sliders (brightness, contrast, saturation, warmth, sharpness, vignette, upscale), undo/redo, PNG export.
- **Gallery**: 10 curated prompt cards with generated previews + your saved creations (IndexedDB).
- **AI Agent**: Turns plain-language goals into an executable step plan — generates images, enhances them, saves to gallery, writes notes/checklists, sets timed reminders, exports backups, and shows **visible image thumbnails** right in the Agent tab (tap any thumbnail to open it in Studio). Uses free AI planning or the local offline planner.
- **Jarvis**: Particle orb with **native Android speech recognition (mic permission) + native Text-to-Speech replies**, custom agent personas, and real action routing ("generate a city", "make a checklist", "remind me in 5 minutes").
- **History**: Searchable, filterable, reusable prompts and actions.
- **Settings**: Provider/API keys, adaptive theme, Eye Comfort Shield, config export/import, cache controls.

## Why it's a real Android app
`android/` is a Gradle Android project (`com.bananastudiox.app`, minSdk 24, targetSdk 35). Its native
`MainActivity` provides:
- Local HTTP asset server (real origin for localStorage / IndexedDB)
- `@JavascriptInterface AndroidBridge.apiFetch` — native `HttpURLConnection`, so API calls never hit WebView CORS limits
- Native file picker (image upload & JSON import), gallery save (`Pictures/BananaStudioX`), share sheet, notifications for reminders, native Toast, and `AndroidBridge.startVoice` / `stopVoice` / `speak` / `stopSpeak` using Android `SpeechRecognizer` and `TextToSpeech`.

## Build the APK on GitHub
The included `.github/workflows/build-apk.yml` builds `app-debug.apk` automatically:
1. Push this folder to a GitHub repo (on `main` or `master`).
2. Open **Actions → Build Android APK → Run workflow** (manual dispatch also creates a Release with the APK).
3. Download `BananaStudioX-APK` artifact, transfer to your phone, and install (allow "Install unknown apps" once).

## Use as a web / PWA app
Open `index.html` in a browser, or serve the folder (`bunx serve .`) and "Add to Home screen".
Optional local text bridge for OpenCode free models: `python3 bridge.py`, then choose **OpenCode Bridge** in Settings.

## Privacy
API keys are stored in this app's local browser storage only. Free/demo art is generated on-device.
Big Pickle and other free OpenCode models may use collected data to improve the model — avoid sensitive content.
This app has no license bypasses, fake admin mode, or billing cheats.
