# The Last Knock
Run: install Node 18+, then `npm install` and `npm run dev`, and open the printed address. `npm run build` makes a release in `dist/`.

- **Voices:** drop ElevenLabs files into `public/audio/voices/lucas/` or `madison/` using the names in `src/voiceManifest.js` (e.g. `lucas/greeting.mp3`). For WAV, change the extension there. Missing files fall back to the browser's built-in voice plus subtitles. No API key is needed.
- **Sound effects:** add `public/audio/sfx/<name>.mp3` (knock, knock1, vibrate, notify, handle, door, carpet, wood, stair, bed, tick, static, rumble, flash, reverse). A looping `ambience/room.mp3` replaces the room tone. The tension drone is synthesized in `src/audio.js`.
- **Dialogue and story:** edit `story()` in `src/main.js`; it reads top to bottom, scene by scene. A new voice line also needs its id in the manifest.
- **VHS look:** the shader in `src/main.js`. `.07` is grain, `.0012` colour fringing, `900.` scanline density; `setPixelRatio(.65)` sets pixelation.
- **Lucas and furniture:** `src/house.js`; replace `lucas()` to use your own model (keep `g` and `update`).
