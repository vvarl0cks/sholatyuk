// popup.js — SholatYuk Popup Controller
const I18N = {
    id: {
        Fajr: 'Subuh',
        Dhuhr: 'Dzuhur',
        Asr: 'Ashar',
        Maghrib: 'Maghrib',
        Isha: 'Isya',
        todayLabel: '🕌 Jadwal Salat Hari Ini',
        gpsBtn: '📍 Deteksi Lokasi GPS',
        gpsLoading: '⏳ Mencari koordinat...',
        gpsUnsupported: '⚠️ Browser tidak mendukung deteksi GPS.',
        gpsError: '⚠️ Izin lokasi ditolak / GPS perangkat tidak aktif.',
        previewLabel: (name, time) => `Preview (${name} • ${time}):`,
        bannerBtn: 'Banner 10m',
        overlayBtn: 'Layar Salat',
        openWebWarn: '⚠️ Buka tab website biasa (misal YouTube/Google) dulu.',
        themeTitle: 'Ganti Tema',
        langTitle: 'Bahasa Indonesia (Klik untuk English)',
        aboutTitleBtn: 'Tentang SholatYuk',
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
            '🕌 <strong>Jadwal Presisi Offline:</strong> Kalkulasi waktu salat standar Kemenag RI & deteksi GPS otomatis.',
            '🔔 <strong>Pengingat 10 Menit Sebelum Azan:</strong> Banner lembut agar sempat menyimpan pekerjaan dan berwudhu.',
            '🖼️ <strong>Layar Salat, Poster & Azan Otomatis:</strong> Overlay menenangkan dengan poster khusus tiap waktu salat, suara azan lembut (50%), auto-pause media, & timer 7 menit.',
            '💻 <strong>Smart Meeting Guard:</strong> Otomatis mencegah layar terkunci saat rapat di Google Meet, Zoom, atau Teams.'
        ],
        aboutAppsTitle: 'Aplikasi Terkait',
        sisterApps: [
            {
                name: '📖 Al-Qur’an Digital',
                desc: 'Baca & pelajari Al-Qur’an online dengan tampilan bersih — quran.sigit.co.uk',
                url: 'https://quran.sigit.co.uk'
            },
            {
                name: '✨ Asmaul Husna',
                desc: '99 Nama Allah ﷻ interaktif & offline — asmaulhusna.sigit.co.uk',
                url: 'https://asmaulhusna.sigit.co.uk'
            },
            {
                name: '🌙 Qadha Tracker',
                desc: 'Pencatat & pengingat hutang puasa Ramadan — qadha.sigit.co.uk',
                url: 'https://qadha.sigit.co.uk'
            }
        ],
        backBtn: '← Kembali ke Jadwal'
    },
    en: {
        Fajr: 'Fajr',
        Dhuhr: 'Dhuhr',
        Asr: 'Asr',
        Maghrib: 'Maghrib',
        Isha: 'Isha',
        todayLabel: '🕌 Today’s Prayer Schedule',
        gpsBtn: '📍 Detect GPS Location',
        gpsLoading: '⏳ Detecting coordinates...',
        gpsUnsupported: '⚠️ Geolocation is not supported by this browser.',
        gpsError: '⚠️ Location permission denied or device GPS is off.',
        previewLabel: (name, time) => `Preview (${name} • ${time}):`,
        bannerBtn: '10m Banner',
        overlayBtn: 'Prayer Screen',
        openWebWarn: '⚠️ Open a regular website tab (e.g. YouTube/Google) first.',
        themeTitle: 'Toggle Theme',
        langTitle: 'English (Click for Bahasa Indonesia)',
        aboutTitleBtn: 'About SholatYuk',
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
            '🕌 <strong>Offline Prayer Calculation:</strong> Accurate prayer times with automatic GPS location detection.',
            '🔔 <strong>10-Minute Pre-Adhan Nudge:</strong> Gentle corner banner to wrap up tasks and prepare for Wudu.',
            '🖼️ <strong>Prayer Screen, Visuals & Soft Adhan:</strong> Calming overlay with dedicated prayer visuals, auto-playing Adhan (50%), media auto-pause, & 7-minute timer.',
            '💻 <strong>Smart Meeting Guard:</strong> Automatically switches to a non-intrusive banner during Google Meet, Zoom, or Teams calls.'
        ],
        aboutAppsTitle: 'Sister Apps',
        sisterApps: [
            {
                name: '📖 Digital Al-Qur’an',
                desc: 'Clean, distraction-free online Qur’an reader — quran.sigit.co.uk',
                url: 'https://quran.sigit.co.uk'
            },
            {
                name: '✨ Asmaul Husna',
                desc: '99 Names of Allah ﷻ, offline & interactive — asmaulhusna.sigit.co.uk',
                url: 'https://asmaulhusna.sigit.co.uk'
            },
            {
                name: '🌙 Qadha Tracker',
                desc: 'Simplify logging missed Ramadan fasts — qadha.sigit.co.uk',
                url: 'https://qadha.sigit.co.uk'
            }
        ],
        backBtn: '← Back to Schedule'
    }
};

const FLAGS = {
    id: `<svg width="20" height="14" viewBox="0 0 20 14" style="border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,0.12);display:block;">
         <rect width="20" height="7" fill="#CE1126"/>
         <rect y="7" width="20" height="7" fill="#FFFFFF"/>
       </svg>`,
    en: `<svg width="20" height="14" viewBox="0 0 60 42" style="border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,0.12);display:block;">
         <rect width="60" height="42" fill="#012169"/>
         <path d="M0,0 L60,42 M60,0 L0,42" stroke="#FFFFFF" stroke-width="8"/>
         <path d="M0,0 L60,42 M60,0 L0,42" stroke="#C8102E" stroke-width="4"/>
         <path d="M30,0 V42 M0,21 H60" stroke="#FFFFFF" stroke-width="14"/>
         <path d="M30,0 V42 M0,21 H60" stroke="#C8102E" stroke-width="8"/>
       </svg>`
};

let settings = null;
let nextPrayer = { key: 'Dhuhr', time: '12:06', diffMins: 0 };
let isAboutOpen = false;

async function init() {
    const data = await chrome.storage.local.get('settings');
    settings = data.settings || {
        city: 'Samarinda',
        lat: -0.5022,
        lng: 117.1536,
        tz: 8,
        method: 'KEMENAG',
        lang: 'id',
        theme: 'auto',
        adhanVolume: 0.5
    };

    if (settings.adhanVolume === 0.35 || typeof settings.adhanVolume !== 'number') {
        settings.adhanVolume = 0.5;
        await chrome.storage.local.set({ settings });
    }

    render();
}

function formatCountdown(mins, lang) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (lang === 'id') return h > 0 ? `-${h}j ${m}m` : `-${m}m`;
    return h > 0 ? `in ${h}h ${m}m` : `in ${m}m`;
}

function render() {
    const lang = settings.lang === 'en' ? 'en' : 'id';
    const t = I18N[lang];

    const langBtn = document.getElementById('lang-toggle');
    langBtn.innerHTML = FLAGS[lang];
    langBtn.title = t.langTitle;

    document.getElementById('theme-toggle').title = t.themeTitle;
    document.getElementById('about-toggle').title = t.aboutTitleBtn;
    document.getElementById('city-label').textContent = `${settings.city} (UTC+${settings.tz})`;
    document.getElementById('today-date-label').textContent = t.todayLabel;
    document.getElementById('gps-btn').textContent = t.gpsBtn;
    document.getElementById('test-pre').textContent = t.bannerBtn;
    document.getElementById('test-full').textContent = t.overlayBtn;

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

    document.getElementById('back-btn').textContent = t.backBtn;

    if (settings.theme === 'dark') document.body.classList.add('dark');
    else document.body.classList.remove('dark');

    const now = new Date();
    const times = PrayerCalc.getTimes(now, settings.lat, settings.lng, settings.tz, settings.method);
    const nowMinutes = now.getHours() * 60 + now.getMinutes();

    let nextFound = false;
    const listEl = document.getElementById('schedule-list');
    listEl.innerHTML = '';

    for (const [key, timeStr] of Object.entries(times)) {
        const [h, m] = timeStr.split(':').map(Number);
        const totalMins = h * 60 + m;
        const isNext = !nextFound && totalMins > nowMinutes;

        if (isNext) {
            nextFound = true;
            nextPrayer = { key, time: timeStr, diffMins: totalMins - nowMinutes };
        }

        const li = document.createElement('li');
        li.className = `schedule-item ${isNext ? 'next' : ''}`;
        const badge = isNext
            ? ` <small style="color:var(--accent);font-weight:600;margin-left:4px;">(${formatCountdown(totalMins - nowMinutes, lang)})</small>`
            : '';
        li.innerHTML = `<span>${t[key]}${badge}</span><span>${timeStr}</span>`;
        listEl.appendChild(li);
    }

    if (!nextFound) {
        const [fh, fm] = times.Fajr.split(':').map(Number);
        nextPrayer = { key: 'Fajr', time: times.Fajr, diffMins: (1440 - nowMinutes) + (fh * 60 + fm) };
    }

    document.getElementById('preview-label').textContent = t.previewLabel(t[nextPrayer.key], nextPrayer.time);
}

function toggleAboutView(forceState) {
    isAboutOpen = typeof forceState === 'boolean' ? forceState : !isAboutOpen;
    document.getElementById('main-view').classList.toggle('hidden', isAboutOpen);
    document.getElementById('about-view').classList.toggle('hidden', !isAboutOpen);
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
        prayer: nextPrayer.key,
        time: nextPrayer.time,
        minutesLeft: 10,
        settings
    };

    try {
        await chrome.tabs.sendMessage(tab.id, payload);
        window.close();
    } catch (_) {
        try {
            await chrome.scripting.insertCSS({ target: { tabId: tab.id }, files: ['content.css'] });
            await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
            await chrome.tabs.sendMessage(tab.id, payload);
            window.close();
        } catch (err) {
            statusEl.textContent = `Error: ${err.message}`;
        }
    }
}

document.getElementById('lang-toggle').onclick = async () => {
    settings.lang = settings.lang === 'id' ? 'en' : 'id';
    await chrome.storage.local.set({ settings });
    render();
};

document.getElementById('theme-toggle').onclick = async () => {
    settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
    await chrome.storage.local.set({ settings });
    render();
};

document.getElementById('about-toggle').onclick = () => toggleAboutView();
document.getElementById('back-btn').onclick = () => toggleAboutView(false);

document.getElementById('gps-btn').onclick = () => {
    const lang = settings.lang === 'en' ? 'en' : 'id';
    const t = I18N[lang];
    const gpsBtn = document.getElementById('gps-btn');
    const statusEl = document.getElementById('status-msg');
    statusEl.textContent = '';
    gpsBtn.textContent = t.gpsLoading;

    if (!navigator.geolocation) {
        statusEl.textContent = t.gpsUnsupported;
        render();
        return;
    }

    navigator.geolocation.getCurrentPosition(async (pos) => {
        settings.lat = Number(pos.coords.latitude.toFixed(4));
        settings.lng = Number(pos.coords.longitude.toFixed(4));
        settings.tz = -new Date().getTimezoneOffset() / 60;
        settings.city = `${settings.lat}, ${settings.lng}`;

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
        statusEl.textContent = t.gpsError;
        render();
    }, { enableHighAccuracy: false, timeout: 10000 });
};

document.getElementById('test-pre').onclick = () => triggerOnActiveTab('pre');
document.getElementById('test-full').onclick = () => triggerOnActiveTab('full');

init();