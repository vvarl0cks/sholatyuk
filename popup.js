// popup.js — SholatYuk Side Panel / Popup Controller (v0.2.0)

const I18N = {
    id: {
        Fajr: 'Subuh',
        Dhuhr: 'Dzuhur',
        Asr: 'Ashar',
        Maghrib: 'Maghrib',
        Isha: 'Isya',
        hijriLabel: 'Hijriah',
        gregLabel: 'Masehi',
        upNext: 'Berikutnya',
        upNextSmall: 'Selanjutnya',
        scheduleTitle: 'Jadwal Salat',
        bannerBtn: 'Banner 10m',
        overlayBtn: 'Layar Salat',
        navHome: 'Jadwal',
        navAbout: 'Tentang',
        navDark: 'Gelap',
        navLight: 'Terang',
        detectPrompt: 'Klik untuk deteksi lokasi kamu',
        gpsLoading: 'Mencari lokasi...',
        gpsUnsupported: '⚠️ Browser tidak mendukung deteksi GPS.',
        gpsError: '⚠️ Izin lokasi ditolak / GPS perangkat mati.',
        openWebWarn: '⚠️ Buka tab website biasa (misal YouTube/Google) dulu.',
        aboutTitle: 'Tentang SholatYuk',
        aboutDesc: 'Ekstensi browser ringan 100% offline-first untuk menjaga waktu salat di tengah aktivitas kerja dan browsing tanpa perlu akun atau server.',
        aboutLinks: [
            {
                name: '🌐 Landing Page',
                desc: 'sholatyuk.sigit.co.uk',
                url: 'https://sholatyuk.sigit.co.uk'
            },
            {
                name: '💻 Repository',
                desc: 'github.com/vvarl0cks/sholatyuk',
                url: 'https://github.com/vvarl0cks/sholatyuk'
            }
        ],
        aboutFeaturesTitle: 'Fitur Utama',
        aboutFeatures: [
            '🕌 <strong>Jadwal Presisi Offline:</strong> Kalkulasi Kemenag RI & deteksi GPS otomatis.',
            '🔔 <strong>Pengingat 10 Menit:</strong> Banner lembut agar sempat menyimpan pekerjaan.',
            '🖼️ <strong>Layar Salat & Azan Offline:</strong> Poster khusus, auto-pause media, & timer 7 menit.',
            '💻 <strong>Smart Meeting Guard:</strong> Aman saat Google Meet, Zoom, atau Teams.'
        ],
        aboutAppsTitle: 'Aplikasi Terkait',
        sisterApps: [
            {
                name: '📖 Al-Qur’an Digital',
                desc: 'quran.sigit.co.uk',
                url: 'https://quran.sigit.co.uk'
            },
            {
                name: '✨ Asmaul Husna',
                desc: 'asmaulhusna.sigit.co.uk',
                url: 'https://asmaulhusna.sigit.co.uk'
            },
            {
                name: '🌙 Qadha Tracker',
                desc: 'qadha.sigit.co.uk',
                url: 'https://qadha.sigit.co.uk'
            }
        ]
    },
    en: {
        Fajr: 'Fajr',
        Dhuhr: 'Dhuhr',
        Asr: 'Asr',
        Maghrib: 'Maghrib',
        Isha: 'Isha',
        hijriLabel: 'Hijri',
        gregLabel: 'Gregorian',
        upNext: 'Up next',
        upNextSmall: 'Up next',
        scheduleTitle: 'Prayer times',
        bannerBtn: '10m Banner',
        overlayBtn: 'Prayer Screen',
        navHome: 'Home',
        navAbout: 'About',
        navDark: 'Dark',
        navLight: 'Light',
        detectPrompt: 'Click to detect your location',
        gpsLoading: 'Locating...',
        gpsUnsupported: '⚠️ Geolocation is not supported.',
        gpsError: '⚠️ Location permission denied or GPS is off.',
        openWebWarn: '⚠️ Open a regular website tab (e.g. YouTube/Google) first.',
        aboutTitle: 'About SholatYuk',
        aboutDesc: 'A lightweight, 100% zero-backend browser extension designed to help you pause work and honor daily prayer times effortlessly.',
        aboutLinks: [
            {
                name: '🌐 Landing Page',
                desc: 'sholatyuk.sigit.co.uk',
                url: 'https://sholatyuk.sigit.co.uk'
            },
            {
                name: '💻 Repository',
                desc: 'github.com/vvarl0cks/sholatyuk',
                url: 'https://github.com/vvarl0cks/sholatyuk'
            }
        ],
        aboutFeaturesTitle: 'Key Features',
        aboutFeatures: [
            '🕌 <strong>Offline Calculation:</strong> Accurate prayer times with automatic GPS detection.',
            '🔔 <strong>10-Min Pre-Adhan Nudge:</strong> Gentle banner to prepare for Wudu.',
            '🖼️ <strong>Prayer Screen & Offline Adhan:</strong> Visuals, auto-pause media, & 7-min timer.',
            '💻 <strong>Smart Meeting Guard:</strong> Non-intrusive during Meet, Zoom, or Teams calls.'
        ],
        aboutAppsTitle: 'Sister Apps',
        sisterApps: [
            {
                name: '📖 Digital Al-Qur’an',
                desc: 'quran.sigit.co.uk',
                url: 'https://quran.sigit.co.uk'
            },
            {
                name: '✨ Asmaul Husna',
                desc: 'asmaulhusna.sigit.co.uk',
                url: 'https://asmaulhusna.sigit.co.uk'
            },
            {
                name: '🌙 Qadha Tracker',
                desc: 'qadha.sigit.co.uk',
                url: 'https://qadha.sigit.co.uk'
            }
        ]
    }
};

const OASIS_SCENES = {
    Fajr: {
        sky: ['#16263b', '#3e5c76', '#e6b88a'],
        duneFar: ['#8a7c7d', '#5c5258'],
        duneNear: ['#574c52', '#2d2930'],
        water: ['#2f6b78', '#153442'],
        sun: { x: 112, y: 102, opacity: 0.9, core: '#ffe2ad', halo: '#f5b878' },
        moonOpacity: 0,
        starsOpacity: 0.45
    },
    Dhuhr: {
        sky: ['#1e6b52', '#5ca388', '#f3e5c3'],
        duneFar: ['#d8b982', '#b89258'],
        duneNear: ['#c69c60', '#8c6737'],
        water: ['#38a68a', '#1b594a'],
        sun: { x: 200, y: 50, opacity: 1, core: '#fff7d1', halo: '#ffe394' },
        moonOpacity: 0,
        starsOpacity: 0
    },
    Asr: {
        sky: ['#2a6152', '#9fb389', '#f2cf8d'],
        duneFar: ['#d1a668', '#a87d44'],
        duneNear: ['#b58648', '#785227'],
        water: ['#2d8a75', '#17493d'],
        sun: { x: 274, y: 72, opacity: 1, core: '#ffebb0', halo: '#f7c46c' },
        moonOpacity: 0,
        starsOpacity: 0
    },
    Maghrib: {
        sky: ['#2a3442', '#9e5948', '#f2a45a'],
        duneFar: ['#8a5748', '#59352f'],
        duneNear: ['#5e3830', '#331e1c'],
        water: ['#8c5f4e', '#2f2930'],
        sun: { x: 300, y: 108, opacity: 0.95, core: '#ffca7a', halo: '#f07b4f' },
        moonOpacity: 0,
        starsOpacity: 0.25
    },
    Isha: {
        sky: ['#071216', '#0f2d2a', '#1c443b'],
        duneFar: ['#1c3b36', '#102421'],
        duneNear: ['#132b28', '#091715'],
        water: ['#1b4d48', '#0c2422'],
        sun: { x: 300, y: 130, opacity: 0, core: '#fff', halo: '#fff' },
        moonOpacity: 1,
        starsOpacity: 0.95
    }
};

function updateOasisScene(prayerKey) {
    const s = OASIS_SCENES[prayerKey] || OASIS_SCENES.Dhuhr;
    const setAttr = (id, attr, val) => {
        const el = document.getElementById(id);
        if (el) el.setAttribute(attr, val);
    };
    setAttr('sky-top', 'stop-color', s.sky[0]);
    setAttr('sky-mid', 'stop-color', s.sky[1]);
    setAttr('sky-bot', 'stop-color', s.sky[2]);
    setAttr('dune-far-top', 'stop-color', s.duneFar[0]);
    setAttr('dune-far-bot', 'stop-color', s.duneFar[1]);
    setAttr('dune-near-top', 'stop-color', s.duneNear[0]);
    setAttr('dune-near-bot', 'stop-color', s.duneNear[1]);
    setAttr('water-top', 'stop-color', s.water[0]);
    setAttr('water-bot', 'stop-color', s.water[1]);
    setAttr('sun-group', 'transform', `translate(${s.sun.x}, ${s.sun.y})`);
    setAttr('sun-group', 'opacity', s.sun.opacity);
    setAttr('sun-core', 'fill', s.sun.core);
    setAttr('sun-halo', 'fill', s.sun.halo);
    setAttr('moon-group', 'opacity', s.moonOpacity);
    setAttr('stars-group', 'opacity', s.starsOpacity);
}

// Crisp Islamicons-style inline SVGs per prayer time
const PRAYER_ICONS = {
    Fajr: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10a4 4 0 0 0-4 4h8a4 4 0 0 0-4-4Z"/><path d="M12 5v2M6.3 7.3l1.4 1.4M17.7 7.3l-1.4 1.4M3 17h18M7 20h10"/></svg>`,
    Dhuhr: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    Asr: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9a4 4 0 0 0-4 4h8a4 4 0 0 0-4-4Z"/><path d="M12 3v2M5.6 5.6l1.4 1.4M18.4 5.6l-1.4 1.4M3 16h18"/><path d="M12 16v5"/></svg>`,
    Maghrib: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 11a4 4 0 0 0-4 4h8a4 4 0 0 0-4-4Z"/><path d="M3 18h18M8 21h8M12 4v4M9.5 6.5L12 9l2.5-2.5"/></svg>`,
    Isha: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/><path d="M17.5 6.5l.6 1.2 1.3.2-.9.9.2 1.3-1.2-.6-1.2.6.2-1.3-.9-.9 1.3-.2.6-1.2Z"/></svg>`
};

let settings = null;
let isAboutOpen = false;
let countdownTimerId = null;
let activePrayerState = {
    key: 'Dhuhr',
    time: '12:08',
    prevKey: 'Fajr',
    targetEpochMs: 0,
    startEpochMs: 0
};

async function init() {
    const data = await chrome.storage.local.get('settings');
    settings = data.settings || {
        city: 'Samarinda',
        lat: -0.5022,
        lng: 117.1536,
        tz: 8,
        method: 'KEMENAG',
        lang: 'id',
        theme: 'dark',
        adhanVolume: 0.5,
        locationDetected: false
    };

    if (typeof settings.locationDetected !== 'boolean') {
        settings.locationDetected = false;
    }

    if (settings.adhanVolume === 0.35 || typeof settings.adhanVolume !== 'number') {
        settings.adhanVolume = 0.5;
        await chrome.storage.local.set({ settings });
    }

    render();
    startLiveCountdown();
}

function updateCalendarDates(lang) {
    const now = new Date();
    try {
        const gregFmt = new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
        document.getElementById('greg-date').textContent = gregFmt.format(now);

        const hijriFmt = new Intl.DateTimeFormat(lang === 'id' ? 'id-ID-u-ca-islamic' : 'en-US-u-ca-islamic', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
        document.getElementById('hijri-date').textContent = hijriFmt.format(now);
    } catch (_) { }
}

function pad2(n) {
    return String(Math.max(0, n)).padStart(2, '0');
}

function updateCountdownTick() {
    const nowMs = Date.now();
    const diffSec = Math.max(0, Math.floor((activePrayerState.targetEpochMs - nowMs) / 1000));
    const h = Math.floor(diffSec / 3600);
    const m = Math.floor((diffSec % 3600) / 60);
    const s = diffSec % 60;
    document.getElementById('live-countdown').textContent = `${pad2(h)}:${pad2(m)}:${pad2(s)}`;

    const totalSpan = Math.max(1, activePrayerState.targetEpochMs - activePrayerState.startEpochMs);
    const elapsedSpan = Math.max(0, nowMs - activePrayerState.startEpochMs);
    const pct = Math.max(4, Math.min(100, (elapsedSpan / totalSpan) * 100));
    document.getElementById('progress-fill').style.width = `${pct.toFixed(1)}%`;

    if (diffSec === 0) {
        render();
    }
}

function startLiveCountdown() {
    if (countdownTimerId) clearInterval(countdownTimerId);
    updateCountdownTick();
    countdownTimerId = setInterval(updateCountdownTick, 1000);
}

function render() {
    const lang = settings.lang === 'en' ? 'en' : 'id';
    const t = I18N[lang];
    const isLight = settings.theme === 'light';

    document.body.classList.toggle('light', isLight);

    // Top dates & labels
    document.getElementById('hijri-label').textContent = t.hijriLabel;
    document.getElementById('greg-label').textContent = t.gregLabel;
    updateCalendarDates(lang);

    // Show prompt if location has not been detected via GPS/IP yet
    document.getElementById('city-label').textContent = settings.locationDetected
        ? settings.city
        : t.detectPrompt;

    document.getElementById('up-next-label').textContent = t.upNext;
    document.getElementById('schedule-title').textContent = t.scheduleTitle;
    document.getElementById('method-meta').textContent = `Kemenag RI • UTC+${settings.tz}`;
    document.getElementById('test-pre').textContent = t.bannerBtn;
    document.getElementById('test-full').textContent = t.overlayBtn;

    // Bottom navigation labels
    document.getElementById('nav-home-label').textContent = t.navHome;
    document.getElementById('nav-lang-label').textContent = lang.toUpperCase();
    document.getElementById('nav-theme-label').textContent = isLight ? t.navLight : t.navDark;
    document.getElementById('nav-about-label').textContent = t.navAbout;

    // About view content
    document.getElementById('about-title').textContent = t.aboutTitle;
    document.getElementById('about-desc').textContent = t.aboutDesc;

    document.getElementById('about-official-links').innerHTML = t.aboutLinks.map((item) => `
    <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="sister-app-item">
      <div class="sister-app-info">
        <span class="sister-app-name">${item.name}</span>
        <span class="sister-app-desc">${item.desc}</span>
      </div>
      <span class="sister-app-arrow" aria-hidden="true">↗</span>
    </a>
  `).join('');

    document.getElementById('about-features-title').textContent = t.aboutFeaturesTitle;
    document.getElementById('about-features-list').innerHTML = t.aboutFeatures.map((item) => `<li>${item}</li>`).join('');

    document.getElementById('about-apps-title').textContent = t.aboutAppsTitle;
    document.getElementById('sister-apps-list').innerHTML = t.sisterApps.map((app) => `
    <a href="${app.url}" target="_blank" rel="noopener noreferrer" class="sister-app-item">
      <div class="sister-app-info">
        <span class="sister-app-name">${app.name}</span>
        <span class="sister-app-desc">${app.desc}</span>
      </div>
      <span class="sister-app-arrow" aria-hidden="true">↗</span>
    </a>
  `).join('');

    // Compute today's schedule
    const now = new Date();
    const times = PrayerCalc.getTimes(now, settings.lat, settings.lng, settings.tz, settings.method);
    const entries = Object.entries(times);

    const prayerDates = entries.map(([key, timeStr]) => {
        const [h, m] = timeStr.split(':').map(Number);
        const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0, 0);
        return { key, timeStr, dt };
    });

    let nextIdx = prayerDates.findIndex((p) => p.dt.getTime() > now.getTime());
    if (nextIdx === -1) {
        const [fh, fm] = times.Fajr.split(':').map(Number);
        const tomorrowFajr = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, fh, fm, 0, 0);
        activePrayerState = {
            key: 'Fajr',
            time: times.Fajr,
            prevKey: 'Isha',
            startEpochMs: prayerDates[prayerDates.length - 1].dt.getTime(),
            targetEpochMs: tomorrowFajr.getTime()
        };
    } else {
        const curr = prayerDates[nextIdx];
        const prev = nextIdx > 0
            ? prayerDates[nextIdx - 1]
            : {
                key: 'Isha',
                dt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 19, 30, 0, 0)
            };
        activePrayerState = {
            key: curr.key,
            time: curr.timeStr,
            prevKey: prev.key,
            startEpochMs: prev.dt.getTime(),
            targetEpochMs: curr.dt.getTime()
        };
    }

    document.getElementById('next-prayer-name').textContent = t[activePrayerState.key];
    document.getElementById('next-prayer-time').textContent = activePrayerState.time;
    document.getElementById('prev-prayer-label').textContent = t[activePrayerState.prevKey];
    document.getElementById('next-prayer-label').textContent = t[activePrayerState.key];

    // Update dynamic desert oasis sky & sun/moon scene based on current prayer period
    updateOasisScene(activePrayerState.prevKey);

    // Render glass prayer schedule list
    const listEl = document.getElementById('schedule-list');
    listEl.innerHTML = '';

    prayerDates.forEach((p, idx) => {
        const isNext = idx === nextIdx;
        const li = document.createElement('li');
        li.className = `prayer-row ${isNext ? 'next' : ''}`;
        li.innerHTML = `
      <div class="prayer-left">
        <div class="icon-box">${PRAYER_ICONS[p.key] || ''}</div>
        <div>
          <div class="prayer-name">${t[p.key]}</div>
          ${isNext ? `<div class="prayer-sub">${t.upNextSmall}</div>` : ''}
        </div>
      </div>
      <div class="prayer-right">
        <span class="prayer-time">${p.timeStr}</span>
        <span style="font-size:12px;opacity:${isNext ? '1' : '0.5'};">🔔</span>
      </div>
    `;
        listEl.appendChild(li);
    });

    updateCountdownTick();
}

function toggleAboutView(forceState) {
    isAboutOpen = typeof forceState === 'boolean' ? forceState : !isAboutOpen;
    document.getElementById('main-view').classList.toggle('hidden', isAboutOpen);
    document.getElementById('about-view').classList.toggle('hidden', !isAboutOpen);
    document.getElementById('tab-home').classList.toggle('active', !isAboutOpen);
    document.getElementById('about-toggle').classList.toggle('active', isAboutOpen);
}

async function triggerOnActiveTab(mode) {
    const lang = settings.lang === 'en' ? 'en' : 'id';
    const statusEl = document.getElementById('status-msg');
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab?.id || !tab.url || /^(chrome|opera|edge|about|moz-extension):/i.test(tab.url)) {
        statusEl.textContent = I18N[lang].openWebWarn;
        return;
    }

    const payload = {
        type: 'TRIGGER_PRAYER',
        mode,
        isPreview: true,
        prayer: activePrayerState.key,
        time: activePrayerState.time,
        minutesLeft: 10,
        settings
    };

    try {
        await chrome.tabs.sendMessage(tab.id, payload);
    } catch (_) {
        try {
            await chrome.scripting.insertCSS({ target: { tabId: tab.id }, files: ['content.css'] });
            await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
            await chrome.tabs.sendMessage(tab.id, payload);
        } catch (err) {
            statusEl.textContent = `Error: ${err.message}`;
        }
    }
}

document.getElementById('tab-home').onclick = () => toggleAboutView(false);
document.getElementById('about-toggle').onclick = () => toggleAboutView();

document.getElementById('lang-toggle').onclick = async () => {
    settings.lang = settings.lang === 'id' ? 'en' : 'id';
    await chrome.storage.local.set({ settings });
    render();
};

document.getElementById('theme-toggle').onclick = async () => {
    settings.theme = settings.theme === 'light' ? 'dark' : 'light';
    await chrome.storage.local.set({ settings });
    render();
};

document.getElementById('gps-btn').onclick = () => {
    const lang = settings.lang === 'en' ? 'en' : 'id';
    const t = I18N[lang];
    const cityLabel = document.getElementById('city-label');
    const statusEl = document.getElementById('status-msg');
    statusEl.textContent = '';
    cityLabel.textContent = t.gpsLoading;

    const fallbackByIp = async () => {
        try {
            const res = await fetch('https://ipwho.is/');
            if (res.ok) {
                const ipData = await res.json();
                if (ipData && ipData.success !== false && ipData.latitude && ipData.longitude) {
                    settings.lat = Number(Number(ipData.latitude).toFixed(4));
                    settings.lng = Number(Number(ipData.longitude).toFixed(4));
                    settings.tz = -new Date().getTimezoneOffset() / 60;
                    settings.city = ipData.city || settings.city || 'Samarinda';
                    settings.locationDetected = true;
                    await chrome.storage.local.set({ settings });
                    statusEl.textContent = lang === 'id'
                        ? `ℹ️ GPS mati — terdeteksi via IP (${settings.city}).`
                        : `ℹ️ GPS off — detected via IP (${settings.city}).`;
                    render();
                    return;
                }
            }
        } catch (_) {
            // Lanjut ke fallback default jika offline
        }

        settings.locationDetected = true;
        await chrome.storage.local.set({ settings });
        statusEl.textContent = t.gpsError;
        render();
    };

    if (!navigator.geolocation) {
        fallbackByIp();
        return;
    }

    navigator.geolocation.getCurrentPosition(async (pos) => {
        settings.lat = Number(pos.coords.latitude.toFixed(4));
        settings.lng = Number(pos.coords.longitude.toFixed(4));
        settings.tz = -new Date().getTimezoneOffset() / 60;
        settings.city = `${settings.lat}, ${settings.lng}`;
        settings.locationDetected = true;

        try {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${settings.lat}&lon=${settings.lng}`,
                { headers: { 'Accept-Language': lang } }
            );
            if (res.ok) {
                const geo = await res.json();
                const addr = geo.address || {};
                const detectedCity = addr.city || addr.town || addr.municipality || addr.county || addr.state;
                if (detectedCity) settings.city = detectedCity;
            }
        } catch (_) {
            // Tetap gunakan koordinat jika offline
        }

        await chrome.storage.local.set({ settings });
        render();
    }, () => {
        fallbackByIp();
    }, { enableHighAccuracy: false, timeout: 10000 });
};

document.getElementById('test-pre').onclick = () => triggerOnActiveTab('pre');
document.getElementById('test-full').onclick = () => triggerOnActiveTab('full');

init();