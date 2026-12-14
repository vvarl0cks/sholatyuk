# SholatYuk — Prayer Time Reminder & Focus Guard

> *"In the name of Allah, the Most Gracious, the Most Merciful"*

**SholatYuk** is a lightweight, 100% offline-first, cross-browser extension (Chrome, Opera, Edge, Brave, and Firefox) designed to help Muslims pause their digital workflow, observe daily prayer times on schedule, and stay spiritually grounded without accounts, tracking, or external servers.

> [!IMPORTANT]
> **🔒 Privacy Policy & Zero-Data Guarantee:**
> SholatYuk collects **zero personal data, zero cookies, zero analytics, and zero tracking**.
>
> * **Local-Only Storage:** Your city, coordinates, theme, language, and volume preferences are saved strictly inside your browser's local storage (`chrome.storage.local`) and never leave your device.
> * **Location Privacy:** GPS coordinates are only accessed when you explicitly click **Detect GPS Location** to compute astronomical prayer times locally on your device. If online, only rounded coordinates are sent to OpenStreetMap Nominatim to display your city name—no user identifiers or history are ever stored or transmitted.
> * **No Backend or Accounts:** There are no user accounts, no cloud databases, and no third-party ad networks.

## 🖼️ Interface Preview

| Schedule & Control Popup | Twin Split-Card Prayer Overlay |
| :---: | :---: |
| ![Schedule & Control Popup](images/popup_preview.png) | ![Twin Split-Card Prayer Overlay](images/overlay_preview.png) |

## ✨ Key Features

* **Offline Astronomical Prayer Calculation:** Built-in `PrayTime.js` engine supporting **Kemenag RI** standards alongside one-click GPS coordinate, city name, and timezone detection.
* **Warm Mushaf Aesthetic & Adaptive Theme:** Crafted with a soothing *Warm Parchment & Emerald-Gold* palette (`#FAF7F0` & `#1E6B52`) and an eye-friendly *Midnight Emerald-Slate* dark mode.
* **Multi-Stage Prayer Alerts (10m Banner, 5m Pre-Adhan & Exact Adhan):**
  * **10 Minutes Before Prayer:** Non-intrusive corner notification banner reminding you to wrap up tasks and prepare for Wudu.
  * **5 Minutes Before & Exact Prayer Time:** Full-screen twin split-card overlay featuring uniform `46px` action buttons—**I Have Prayed** (highlighted with an eye-catching rotating RGB pill border) and **Snooze 5 Mins**.
* **Dedicated View-Only Preview Mode:** Previewing the **Prayer Screen** from the popup opens in safe read-only preview mode with a single **Close Preview** button, preventing accidental 5-minute snooze loops outside actual prayer times.
* **Twin Split-Card Full-Screen Prayer Overlay:**
  * Displays a symmetrical **two-card layout** (`32px` center gap): a framed local prayer visual (`subuh`, `zuhur`, `ashar`, `maghrib`, `isya` with automatic `.png`/`.jpg`/`.jpeg`/`.webp` format detection) on the left paired with an identical-height reminder card on the right.
  * Automatically plays a soothing Adhan (`50%` default volume) with built-in mute/unmute, volume slider, and a Web Audio chime fallback.
  * Includes a **7-minute circular SVG countdown timer** that automatically closes the overlay and resumes work when finished.
* **Smart Media Auto-Pause:** Automatically pauses playing `<video>` and `<audio>` elements (such as YouTube or Spotify Web) when the prayer overlay triggers, and resumes playback once dismissed.
* **Smart Meeting Guard:** Automatically detects active video calls on **Google Meet**, **Zoom**, and **Microsoft Teams**, downgrading the full-screen lock into a quiet corner banner so live meetings are never interrupted.
* **Bilingual Support (ID / EN):** Instant language toggle with crisp SVG flag icons (Indonesian & British flags) translating all schedules, overlays, and About sections.
* **Sister Islamic Apps Directory:** Quick access inside the **About** tab to companion tools: [Digital Al-Qur’an](https://quran.sigit.co.uk), [Asmaul Husna](https://asmaulhusna.sigit.co.uk), and [Qadha Tracker](https://qadha.sigit.co.uk).

## 🚀 How to Install

### Option A: Install on Chromium Browsers (Chrome, Opera, Edge, Brave)

1. **Download the Extension:**
   * Click the green **Code** button on GitHub and select **Download ZIP** (or clone via `git clone https://github.com/vvarl0cks/sholatyuk.git`).
   * Extract the downloaded `.zip` file to a permanent folder on your computer (e.g., `Documents/sholatyuk`). *Do not delete this folder after installing.*
2. **Open the Extensions Page:**
   * **Google Chrome:** Navigate to `chrome://extensions`
   * **Opera / Opera GX:** Navigate to `opera://extensions`
   * **Microsoft Edge:** Navigate to `edge://extensions`
   * **Brave:** Navigate to `brave://extensions`
3. **Enable Developer Mode:**
   * Toggle **Developer mode** ON (located in the top-right corner of the extensions page).
4. **Load the Extension:**
   * Click **Load unpacked** and select the extracted `sholatyuk` folder (the folder containing `manifest.json`).
5. **Pin to Toolbar:**
   * Click the **Extensions (puzzle piece)** icon in your browser's top toolbar and click the **Pin** icon next to **SholatYuk** for easy one-click access.

### Option B: Install on Mozilla Firefox

1. Download and extract the `sholatyuk` folder to your computer.
2. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on...**
4. Open the `sholatyuk` folder and select the `manifest.json` file.

## 📖 How to Use

### 1. Set Your Location

* Click the **SholatYuk** icon in your browser toolbar to open the schedule popup.
* Click **📍 Detect GPS Location** and allow location access when prompted. SholatYuk will automatically detect your city name, timezone, and accurate local prayer times.

### 2. Customize Language, Theme & Visuals

* **Language Toggle (Flag Icon):** Switch seamlessly between **Bahasa Indonesia (ID)** and **English (EN)**.
* **Theme Toggle (`🌓`):** Switch between the warm parchment light mode and midnight emerald dark mode.
* **About (`i`):** View extension details, feature highlights, sister Islamic apps, and project credits.
* **Custom Prayer Posters:** Place `.png`, `.jpg`, `.jpeg`, or `.webp` images named `subuh`, `zuhur`, `ashar`, `maghrib`, and `isya` inside the `images/` folder to display tailored reminder posters alongside each prayer overlay.

### 3. Preview Reminders Anytime

* Open any regular website tab (e.g., Google, YouTube, or an article—*browser internal `chrome://` or `opera://` pages restrict extension overlays*).
* Open the **SholatYuk** popup and click:
  * **10m Banner:** Previews the corner notification that appears 10 minutes before prayer time.
  * **Prayer Screen:** Opens the twin split-card overlay in **Preview Mode** with a dedicated **Close Preview** button so you can inspect the layout and audio without triggering real prayer snooze timers.

### 4. Daily Workflow When Prayer Time Arrives

1. **10 Minutes Before Prayer:** A gentle corner banner notifies you to wrap up your work and prepare for Wudu.
2. **5 Minutes Before & At Exact Prayer Time:**
   * Any playing video or audio automatically pauses.
   * The twin split-card prayer overlay appears with the corresponding prayer poster on the left, soft Adhan (`50%` volume—adjustable via the built-in slider), and a **07:00 circular countdown timer** on the right.
   * *Note:* If you are in an active **Google Meet**, **Zoom**, or **Microsoft Teams** call, SholatYuk automatically switches to a non-intrusive corner banner instead of locking your screen.
3. **Confirming Prayer:**
   * Click **I Have Prayed** (highlighted with the rotating RGB border) to dismiss the overlay immediately, clear any pending snooze alarms, and resume your paused media.
   * Click **Snooze 5 Mins** if you need five extra minutes before starting prayer, or leave the overlay unattended—it will automatically close and resume your media once the 7-minute timer finishes.

## 🛠️ Tech Stack & Project Structure

* **Manifest Version:** Manifest V3 (Cross-browser compatible with Chromium & Gecko/Firefox)
* **Core Languages:** Vanilla HTML5, CSS3, and ES6+ JavaScript (Zero framework overhead)
* **Background Scheduling:** `chrome.alarms` & `chrome.scripting` with dynamic tab injection fallback
* **Local Persistence:** `chrome.storage.local` (100% private, zero cookies, zero external database)

```text
sholatyuk/
├── manifest.json       # Cross-browser Manifest V3 configuration & web_accessible_resources
├── background.js       # Service worker for 1-minute schedule checks, alarms & snooze
├── praytime.js         # Offline astronomical prayer time calculation library
├── content.js          # Twin split-card overlay, preview mode, multi-format poster loader & Adhan
├── content.css         # CSS-isolated styling for symmetrical twin cards, RGB pill & banners
├── popup.html          # Extension popup UI (Schedule, About & Sister Apps views)
├── popup.css           # Emerald-Gold / Warm Parchment theme & water-bubble animations
├── popup.js            # Popup controller, GPS & city detection, bilingual i18n & preview
├── images/             # Prayer posters (subuh, zuhur, ashar, maghrib, isya) & UI previews
└── icons/              # Extension icons (16x16, 48x48, 128x128)
```

## 🛡️ Privacy Policy

SholatYuk is built on strict **Privacy-by-Design** principles:

1. **No Data Collection:** We do not collect, store, sell, or share any personal information, browsing history, IP addresses, or usage telemetry.
2. **No Cookies or Trackers:** The extension sets zero cookies and loads zero third-party analytics scripts.
3. **On-Device Location Processing:** Location access (`geolocation` permission) is strictly user-initiated via the **Detect GPS Location** button. Coordinates are stored solely in your local browser storage (`chrome.storage.local`) and used locally by `PrayTime.js` to calculate prayer schedules.
4. **Network Requests:** External network requests occur only when:
   * Playing the Adhan audio stream (`cdn.aladhan.com`) during prayer time (falls back to a local offline Web Audio chime if offline).
   * Resolving your human-readable city name via OpenStreetMap Nominatim when you click **Detect GPS Location** (falls back to raw coordinates if offline).

## 🔗 Sister Apps

* 📖 **Digital Al-Qur’an:** [quran.sigit.co.uk](https://quran.sigit.co.uk) — Clean, distraction-free online Qur’an reader
* ✨ **Asmaul Husna:** [asmaulhusna.sigit.co.uk](https://asmaulhusna.sigit.co.uk) — 99 Names of Allah ﷻ, offline & interactive
* 🌙 **Qadha Tracker:** [qadha.sigit.co.uk](https://qadha.sigit.co.uk) — Simplify logging missed Ramadan fasts

## 📜 Changelog

### `[v0.1.7]` — Preview Mode Isolation, 5-Min Pre-Adhan Trigger, Uniform RGB Buttons & Smart Poster Fallback

* **Added:** Separated **Preview Mode** (`isPreview: true` when launched from the popup) from **Scheduled Prayer Mode**—displaying a dedicated **Close Preview** button during manual previews so users never trigger accidental 5-minute snooze loops outside actual prayer times.
* **Added:** Automated **5-minute pre-Adhan** full overlay trigger alongside the 10-minute banner and exact Adhan trigger in `background.js`, plus automatic snooze alarm cleanup when **I Have Prayed** is confirmed.
* **Improved:** Standardized all overlay action buttons (`I Have Prayed`, `Snooze 5 Mins`, and `Close Preview`) to a uniform `46px` pill height for crisp horizontal alignment.
* **Added:** Smooth rotating RGB `conic-gradient` border animation around the primary **I Have Prayed** button (`prefers-reduced-motion` compliant).
* **Fixed:** Added automatic multi-extension image fallback (`.png` → `.jpg` → `.jpeg` → `.webp`) and `web_accessible_resources` (`images/*`) configuration so dedicated prayer posters reliably render across all pages.

### `[v0.1.6]` — GPS City Detection, Sister Apps Directory, Privacy Policy & UI Previews

* **Added:** `"geolocation"` permission in `manifest.json` alongside reverse-geocoding city lookup (OpenStreetMap Nominatim) and clear bilingual error messages when clicking **Detect GPS Location**.
* **Added:** **Sister Apps** section inside the **About** view featuring quick links to [quran.sigit.co.uk](https://quran.sigit.co.uk), [asmaulhusna.sigit.co.uk](https://asmaulhusna.sigit.co.uk), and [qadha.sigit.co.uk](https://qadha.sigit.co.uk).
* **Added:** Explicit **Privacy Policy & Zero-Data Guarantee** notice and side-by-side UI preview screenshots (`images/popup_preview.png` & `images/overlay_preview.png`) in `README.md`.

### `[v0.1.5]` — Twin Split-Card Prayer Visuals, Streamlined Flow & 50% Adhan Default

* **Added:** Symmetrical **twin split-card layout** on the full-screen prayer overlay—displaying dedicated prayer visuals (`images/subuh`, `zuhur`, `ashar`, `maghrib`, `isya`) inside a matching card frame on the left, evenly spaced (`32px` gap) beside the reminder card on the right.
* **Improved:** Hardened `content.css` with scoped `box-sizing: border-box` and fixed uniform card heights (`490px`) so host website styles never distort alignment or spacing.
* **Updated:** Raised default Adhan audio volume from `35%` to **`50%`** for clearer playback upon trigger.
* **Removed:** Removed the post-prayer 33x Tasbih counter and daily streak tracker from the popup, overlay, and About view for a cleaner, faster single-click dismissal flow.

### `[v0.1.4]` — About Section & Footer Refinement

* **Added:** Dedicated **About (`i`)** button next to the theme toggle in the popup header.
* **Added:** Bilingual About view showcasing extension overview, version badge, and key features list.
* **Moved:** Relocated the *"In the name of Allah, the Most Gracious, the Most Merciful"* credit and animated water-bubble GitHub link (`@vvarl0cks`) into the bottom of the About view for a cleaner main schedule layout.

### `[v0.1.3]` — Soft Auto-Adhan, Full Bilingual Translation & GitHub Credits

* **Added:** Automatic soft Adhan playback when the full-screen prayer overlay triggers across all five daily prayers, complete with volume slider, mute toggle, and Web Audio chime fallback.
* **Fixed:** Complete English (`EN`) and Indonesian (`ID`) localization across all popup buttons, GPS status messages, and preview labels.
* **Added:** Footer credit with interactive rising water-bubble hover animation on the GitHub link.

### `[v0.1.2]` — Emerald-Gold Aesthetic, Expanded Popup & 7-Minute Auto-Close Ring

* **Redesigned:** Updated popup and overlay color palettes to match a calm *Warm Parchment & Emerald-Gold* theme with dark mode support.
* **Improved:** Widened popup layout to `390px` for better readability and spacing.
* **Replaced:** Switched text-based language toggle (`ID`/`EN`) to crisp vector SVG flag icons.
* **Added:** Circular SVG **7-minute countdown timer** (`07:00` → `00:00`) inside the full-screen prayer overlay that automatically dismisses the screen and resumes paused media upon completion.

### `[v0.1.1]` — Direct Tab Injection & Manifest V3 Messaging Fixes

* **Fixed:** Resolved Manifest V3 asynchronous message listener port closures in `content.js` and `background.js`.
* **Improved:** Added `scripting` permission and automatic CSS/JS injection fallback in `popup.js` and `background.js` so overlays trigger reliably on open tabs without requiring a manual page refresh.
* **Added:** Real-time countdown indicators (`-Xh Ym`) next to the upcoming prayer in the popup schedule.

### `[v0.1.0]` — Initial Core Release

* **Built:** Core Manifest V3 extension architecture with `PrayTime.js` offline prayer calculations (Kemenag RI default).
* **Added:** Automated 1-minute alarm scheduler, 10-minute pre-Adhan corner banner, full-screen prayer overlay, media auto-pause, Smart Meeting Guard (Meet/Zoom/Teams), and 5-minute snooze.

## 👤 Author

Created with sincerity by [**@vvarl0cks**](https://github.com/vvarl0cks).