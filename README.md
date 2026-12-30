# ULTRON — Windows 4K Holographic Desktop HUD (Electron + Three.js)

Full-English native desktop application for Windows powered by **Electron** and a real-time **Three.js 3D WebGL** holographic core, connected directly to your **ULTRON Brain Cloudflare Worker (`v9.3`)**.

## Features
- **4K Volumetric 3D Core (Three.js):** 1,800-node glowing neural sphere, dynamic synapse lines, inner faceted icosahedron plasma cage, 3 tilted counter-rotating gyroscope rings, interactive mouse 3D orbit drag, tap shockwave pulses, and live audio-reactive breathing.
- **Native Windows Controls:** Frameless Stark title bar (Minimize / Maximize / Fullscreen / Pin Always-on-Top / Close) + global summon hotkey **`Ctrl + Shift + U`**.
- **Live PC Telemetry:** Real-time CPU %, RAM %, and hostname directly from Node `os`.
- **Full Worker Integration:** `GET /`, `GET /brain`, `POST /sync-brain`, `GET/POST /city`, `GET /prayer`, `GET/POST /mode`, `GET/POST/DELETE /memory`, and `POST /chat` with persistent `brain_hits` source chips.
- **Desk Tools:** Pomodoro focus timer, Open-Meteo Geocoding weather (no Cairo fallback), prayer times, and Quran Radio live stream.
- **Security:** Zero hardcoded API keys — enter `x-ultron-key` in **Settings** (`localStorage`).

## Build the Portable `.exe`

### Option 1: GitHub Actions (Recommended)
1. Create a GitHub repository (e.g. `ultron-windows`) and push all files from this folder (including `.github`).
2. Open the **Actions** tab → **Build ULTRON Windows EXE**.
3. When green, download **`ULTRON-windows-exe`** from **Artifacts** and run `ULTRON-Windows-x64.exe` directly (no installer required).

### Option 2: Run Locally
```bash
npm install
npm start
```
To build the `.exe` locally:
```bash
npm run build:win
```
