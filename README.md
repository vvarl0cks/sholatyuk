# 🕌 SholatYuk — Prayer Reminder & Focus Guard

> *"In the name of الله, the Most Gracious, the Most Merciful"*

**SholatYuk** is a lightweight, 100% offline-first browser extension for **Google Chrome, Opera, Microsoft Edge, Brave, and Mozilla Firefox** that helps you pause work, step away from screens, and honor daily prayer times effortlessly.

* **Official Landing Page:** [sholatyuk.sigit.co.uk](https://sholatyuk.sigit.co.uk)
* **GitHub Repository:** [github.com/vvarl0cks/sholatyuk](https://github.com/vvarl0cks/sholatyuk)

---

## 🖼️ App Preview & Screenshots

| Extension Popup (Schedule & GPS) | Twin Split-Card Prayer Overlay |
| :---: | :---: |
| <img src="images/popup_preview.png" alt="SholatYuk Popup Schedule" width="320" /> | <img src="images/overlay_preview.png" alt="SholatYuk Twin Split-Card Overlay" width="520" /> |
| *Warm Parchment UI with live countdown & automatic GPS detection* | *Symmetrical Twin Split-Card layout with reflection poster & 7-minute timer* |

---

## ✨ Key Features

* **🕌 Offline Prayer Schedule Engine (`Kemenag RI`):** Computes daily prayer times (*Fajr, Dhuhr, Asr, Maghrib, Isha*) locally using astronomical formulas (`praytime.js`) with automatic GPS coordinate, city name, and UTC timezone detection.
* **🔔 Multi-Stage Pre-Adhan Alerts:**
  * **10 Minutes Before Adhan:** Subtle corner banner reminding you to wrap up tasks and prepare for Wudu.
  * **5 Minutes Before & Exact Adhan Time:** Fullscreen **Twin Split-Card Overlay** featuring a dedicated reflection poster on the left and a 7-minute circular countdown timer on the right.
* **🔊 Soft Adhan & Offline Audio Fallback:** Automatically plays a soothing Adhan (`50%` default volume) at real prayer times with automatic fallback to bundled local `audio/azan.mp3` via `Blob URL` (bypassing strict website CSPs), while staying completely silent in **Preview Mode**.
* **⏯️ Media Auto-Pause & Resume:** Automatically pauses playing YouTube videos or web audio when the prayer screen opens and resumes playback once dismissed.
* **💻 Smart Meeting Guard:** Automatically detects active calls on **Google Meet**, **Zoom**, and **Microsoft Teams**, downgrading the fullscreen overlay into a non-intrusive corner banner so meetings are never interrupted.
* **🎨 Warm Parchment & Midnight Dark Themes + Bilingual UI (`ID` / `EN`):** Built with a calming `#FAF7F0` Warm Parchment & `#1E6B52` Emerald palette, dark mode toggle, and instant Indonesian/English switching.

---

## 📁 Project Structure

```text
sholatyuk/
├── manifest.json       # Manifest V3 configuration (Chromium & Firefox Gecko)
├── background.js       # Service worker for 1-minute prayer schedule & snooze alarms
├── praytime.js         # Offline astronomical prayer time calculator (Kemenag RI)
├── popup.html          # Extension popup UI (Schedule & About views)
├── popup.css           # Warm Parchment & Midnight Dark styles for popup
├── popup.js            # Popup controller, GPS detection, & preview triggers
├── content.js          # In-page banner, Twin Split-Card overlay, & dual-source Adhan engine
├── content.css         # Overlay layout, poster card, & rotating RGB pill border styles
├── icons/              # Extension toolbar icons (16px, 48px, 128px)
├── images/             # Dedicated reflection posters (subuh, zuhur, ashar, maghrib, isya)
├── preview/            # README preview screenshots (popup-preview.png, overlay-preview.png)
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
5. Pin **SholatYuk** to your toolbar, open the popup, and click **Detect GPS Location** (`Deteksi Lokasi GPS`).

---

## 🛡️ Privacy Policy

* **Zero Data Collection:** SholatYuk does not collect, transmit, or store any browsing history, IP addresses, or personal data on external servers.
* **No Cookies:** The extension never sets or reads browser cookies.
* **Local Storage Only:** Your coordinates, city name, language, and theme preferences remain strictly inside `chrome.storage.local` on your device.

---

## 🌙 Sister Islamic Apps

* 📖 **Digital Al-Qur’an:** [quran.sigit.co.uk](https://quran.sigit.co.uk) — Clean, distraction-free online Qur’an reader.
* ✨ **Asmaul Husna:** [asmaulhusna.sigit.co.uk](https://asmaulhusna.sigit.co.uk) — 99 Names of Allah ﷻ, offline & interactive.
* 🌙 **Qadha Tracker:** [qadha.sigit.co.uk](https://qadha.sigit.co.uk) — Simplify logging and tracking missed Ramadan fasts.

---

## 📜 Changelog

### `[v0.1.7]` — Offline Adhan Fallback, Preview Mode Separation & Manifest Hardening

* **Added:** Dual-source Adhan audio engine in `content.js` supporting online streams with automatic offline fallback to bundled `audio/azan.mp3` via `Blob URL` (bypassing strict site CSP restrictions).
* **Added:** Silent **Preview Mode** (`isPreview: true`) when testing via the popup's **Prayer Screen** (`Layar Salat`) button, featuring a dedicated `Close Preview` button and zero Adhan audio playback.
* **Added:** Official Landing Page ([sholatyuk.sigit.co.uk](https://sholatyuk.sigit.co.uk)) and GitHub repository links inside the popup's **About** view, plus updated `In the name of الله` footer credit.
* **Fixed:** Restored extension toolbar `icons` (`16`, `48`, `128`) in `manifest.json`, added `audio/azan.mp3` and `images/*` to `web_accessible_resources`, and wrapped `importScripts('praytime.js')` in a safe `try/catch` guard in `background.js`.
* **Improved:** Standardized all overlay action buttons to a uniform `46px` pill height with a rotating conic-gradient RGB outline on the primary **I Have Prayed** (`Sudah Salat`) button.

### `[v0.1.6]` — Twin Split-Card Overlay & Multi-Format Poster Loader

* **Added:** Symmetrical Twin Split-Card fullscreen overlay displaying prayer reflection posters (`subuh`, `zuhur`, `ashar`, `maghrib`, `isya`) with automatic extension fallback (`.png` → `.jpg` → `.jpeg` → `.webp`).
* **Added:** 5-minute pre-Adhan reminder overlay trigger alongside the 10-minute pre-Adhan corner banner.

### `[v0.1.5]` — Smart Meeting Guard & Bilingual Popup

* **Added:** Automatic active meeting detection for Google Meet, Zoom, and Microsoft Teams.
* **Added:** Indonesian (`ID`) and English (`EN`) localization, Dark Mode toggle, and reverse-geocoded GPS city detection.

---

## 👤 Author

Built with sincerity by [**@vvarl0cks**](https://github.com/vvarl0cks).
