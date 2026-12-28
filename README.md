# 🕌 SholatYuk — Prayer Reminder & Focus Guard

> *"In the name of الله, the Most Gracious, the Most Merciful"*

**SholatYuk** is a lightweight, 100% offline-first browser extension for **Google Chrome, Opera, Microsoft Edge, Brave, and Mozilla Firefox** that helps you pause work, step away from screens, and honor daily prayer times effortlessly.

* **Official Landing Page:** [sholatyuk.sigit.co.uk](https://sholatyuk.sigit.co.uk)
* **GitHub Repository:** [github.com/vvarl0cks/sholatyuk](https://github.com/vvarl0cks/sholatyuk)

---

## 🖼️ App Preview & Screenshots

| Extension Side Panel (Oasis & Glass UI) | Twin Split-Card Prayer Overlay |
| :---: | :---: |
| ![SholatYuk Side Panel Preview](images/popup_preview.png) | ![SholatYuk Overlay Preview](images/overlay_preview.png) |
| *Full edge-to-edge Side Panel with Hype4 Glassmorphism, dynamic desert oasis, Hijri/Gregorian dates, live countdown & breathable RGB outline* | *Symmetrical Twin Split-Card layout with reflection poster & 7-minute timer* |

---

## ✨ Key Features

* **🪟 Sticky Side Panel Experience (Full Edge-to-Edge):** Opens as a persistent right-hand Side Panel (`sidePanel` API) with a zero-margin, full edge-to-edge layout wrapped in a subtle **breathable RGB outline** (`panelRgbBreath`).
* **🏜️ Dynamic Desert Oasis Hero:** Full-bleed desert oasis backdrop whose sky gradient, sun position, crescent moon, and stars dynamically adapt to the current prayer period (*Subuh, Dzuhur, Ashar, Maghrib, Isya*).
* **🪟 Hype4 Glassmorphism UI & Ambient Glow Orbs:** Frosted glass cards (`blur: 5px`, `opacity: 0.7`) layered over soft ambient glow orbs, supporting both **Midnight Emerald Dark Mode** and **Warm Parchment Light Mode**, Hijriah/Masehi date pills, Islamicons-style crisp prayer icons, and a floating bottom navigation bar.
* **📍 Smart GPS + Automatic IP Fallback:** Automatically detects your city and coordinates via device GPS—and gracefully falls back to IP-based location (`ipwho.is`) when PC location services are turned off, highlighted by a breathable RGB location pill.
* **🕌 Offline Prayer Schedule Engine (`Kemenag RI`):** Computes daily prayer times (*Fajr, Dhuhr, Asr, Maghrib, Isha*) locally using astronomical formulas (`praytime.js`).
* **🔔 Multi-Stage Pre-Adhan Alerts:**
  * **10 Minutes Before Adhan:** Subtle corner banner reminding you to wrap up tasks and prepare for Wudu.
  * **5 Minutes Before & Exact Adhan Time:** Fullscreen **Twin Split-Card Overlay** featuring a dedicated reflection poster on the left and a 7-minute circular countdown timer on the right.
* **🔊 Soft Adhan & Offline Audio Fallback:** Automatically plays a soothing Adhan (`50%` default volume) at real prayer times with automatic fallback to bundled local `audio/azan.mp3` via `Blob URL`, while staying completely silent in **Preview Mode**.
* **⏯️ Media Auto-Pause & Smart Meeting Guard:** Automatically pauses playing YouTube videos/audio during prayer time and downgrades the fullscreen overlay to a quiet banner during active **Google Meet**, **Zoom**, and **Microsoft Teams** calls.

---

## 📁 Project Structure

```text
sholatyuk/
├── manifest.json       # Manifest V3 configuration (Side Panel, Chromium & Firefox)
├── background.js       # Service worker for prayer schedule, Side Panel & snooze alarms
├── praytime.js         # Offline astronomical prayer time calculator (Kemenag RI)
├── popup.html          # Side Panel / Popup UI (Ambient Orbs, Oasis Hero, Schedule & About)
├── popup.css           # Hype4 Glassmorphism, Full Edge-to-Edge & breathable RGB outline CSS
├── popup.js            # Controller, Hijri/Gregorian dates, live countdown & GPS/IP fallback
├── content.js          # In-page banner, Twin Split-Card overlay & dual-source Adhan engine
├── content.css         # Overlay layout, poster card & rotating RGB pill border styles
├── icons/              # Extension toolbar icons (16px, 48px, 128px)
├── images/             # Dedicated reflection posters (subuh, zuhur, ashar, maghrib, isya)
└── audio/
    └── azan.mp3        # Offline fallback Adhan audio file
```

---

## 🚀 Installation (Developer / Unpacked Mode)

1. Download or clone this repository (`git clone https://github.com/vvarl0cks/sholatyuk.git`).
2. Open your browser's extensions management page:
   * **Chrome / Brave / Edge:** `chrome://extensions`
   * **Opera / Opera GX:** `opera://extensions`
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the `sholatyuk` folder containing `manifest.json`.
5. Pin **SholatYuk** to your toolbar, click the icon to open the sticky Side Panel, and click the location pill to sync your local schedule.

---

## 🛡️ Privacy Policy

* **Zero Data Collection:** SholatYuk does not collect, transmit, or store any browsing history or personal data on external servers.
* **No Cookies:** The extension never sets or reads browser cookies.
* **Local Storage Only:** Your coordinates, city name, language, and theme preferences remain strictly inside `chrome.storage.local` on your device.

---

## 🌙 Sister Islamic Apps

* 📖 **Digital Al-Qur’an:** [quran.sigit.co.uk](https://quran.sigit.co.uk) — Clean, distraction-free online Qur’an reader.
* ✨ **Asmaul Husna:** [asmaulhusna.sigit.co.uk](https://asmaulhusna.sigit.co.uk) — 99 Names of Allah ﷻ, offline & interactive.
* 🌙 **Qadha Tracker:** [qadha.sigit.co.uk](https://qadha.sigit.co.uk) — Simplify logging and tracking missed Ramadan fasts.

---

## 📜 Changelog

### `[v0.2.0]` — Hype4 Glassmorphism, Full Edge-to-Edge Side Panel & RGB Breath Outline
* **Added:** Sticky browser **Side Panel** integration (`sidePanel` permission & `setPanelBehavior`) so SholatYuk stays open alongside your tabs.
* **Added:** **Hype4 Glassmorphism** design system (`--glass-blur: 5px`, `--glass-alpha: 0.7`, specular inset borders) layered over 3 ambient glow orbs (`.orb-1`, `.orb-2`, `.orb-3`) in both Dark and Light modes.
* **Added:** **Full Edge-to-Edge** shell layout eliminating white/cream corner borders in Light Mode, wrapped with a thin **breathable RGB outline** (`@keyframes panelRgbBreath`) around the entire Side Panel viewport.
* **Added:** Full-bleed **Dynamic Desert Oasis** hero backdrop that shifts sky palette, sun position, crescent moon, and stars according to the current prayer time (*Subuh, Dzuhur, Ashar, Maghrib, Isya*).
* **Added:** Hijriah & Masehi date pills, live digital countdown (`HH:MM:SS`), prayer progress bar, Islamicons-style prayer icons, and a floating bottom navigation bar (**Jadwal / Bahasa / Tema / Tentang**).
* **Added:** Breathable RGB border animation on the location pill (`@keyframes rgbBreath`) with prompt text (`"Klik untuk deteksi lokasi kamu"`) before detection and automatic **IP-based location fallback (`ipwho.is`)** when PC GPS is disabled.
* **Added:** Small GitHub icon link to [@vvarl0cks](https://github.com/vvarl0cks) below the *Bismillah* footer inside the **About** view.
* **Fixed:** Restored `"images/*"` wildcard in `manifest.json` (`web_accessible_resources`) and native `<img>` fallback loading in `content.js` so all reflection posters (`subuh.png`, `zuhur.png`, `ashar.png`, `maghrib.png`, `isya.jpg`) render reliably without CORS/CSP errors.
* **Fixed:** Restored complete `TEXT` dictionary and template syntax in `content.js` to resolve `Receiving end does not exist` connection errors during preview triggers.

### `[v0.1.7]` — Offline Adhan Fallback, Preview Mode Separation & Manifest Hardening
* **Added:** Dual-source Adhan audio engine supporting online streams with automatic offline fallback to bundled `audio/azan.mp3` via `Blob URL`.
* **Added:** Silent **Preview Mode** (`isPreview: true`) for testing **Prayer Screen** without playing Adhan audio.
* **Added:** Official Landing Page ([sholatyuk.sigit.co.uk](https://sholatyuk.sigit.co.uk)) and GitHub repository links inside the **About** view.
* **Fixed:** Restored extension toolbar `icons` (`16`, `48`, `128`) in `manifest.json` and wrapped `importScripts('praytime.js')` in a safe `try/catch` guard in `background.js`.

### `[v0.1.6]` — Twin Split-Card Overlay & Multi-Format Poster Loader
* **Added:** Symmetrical Twin Split-Card fullscreen overlay displaying prayer reflection posters with automatic extension fallback (`.png` → `.jpg` → `.jpeg` → `.webp`).
* **Added:** 5-minute pre-Adhan reminder overlay trigger alongside the 10-minute pre-Adhan corner banner.

### `[v0.1.5]` — Smart Meeting Guard & Bilingual Popup
* **Added:** Automatic active meeting detection for Google Meet, Zoom, and Microsoft Teams.
* **Added:** Indonesian (`ID`) and English (`EN`) localization, Dark Mode toggle, and reverse-geocoded GPS city detection.

---

## 👤 Author

Built with sincerity by [**@vvarl0cks**](https://github.com/vvarl0cks).