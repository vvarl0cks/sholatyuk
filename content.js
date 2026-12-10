// content.js — SholatYuk Split-Card Overlay (Twin Cards Left & Right), 50% Adhan Auto-Play & 7-Min Timer
(() => {
    if (window.__SHOLATYUK_LOADED__) return;
    window.__SHOLATYUK_LOADED__ = true;

    const MEETING_HOSTS = ['meet.google.com', 'zoom.us', 'teams.microsoft.com'];
    const AUTO_CLOSE_SECONDS = 7 * 60; // 7 menit
    const ADHAN_STREAM_URL = 'https://cdn.aladhan.com/audio/adhans/a1.mp3';
    const DEFAULT_VOLUME = 0.5; // 50%

    const PRAYER_IMAGE_MAP = {
        Fajr: 'subuh',
        Dhuhr: 'zuhur',
        Asr: 'ashar',
        Maghrib: 'maghrib',
        Isha: 'isya'
    };

    const COPY = {
        id: {
            Fajr: 'Subuh', Dhuhr: 'Dzuhur', Asr: 'Ashar', Maghrib: 'Maghrib', Isha: 'Isya',
            badge: '• Waktunya Salat •',
            heading: (p) => `Telah Masuk Waktu ${p}`,
            autoCloseLabel: 'tutup otomatis',
            adhanPlaying: '🔊 Azan Berkumandang',
            adhanMuted: '🔇 Azan Dijeda',
            adhanTapPlay: '▶️ Putar Azan',
            quote: '“Sesungguhnya salat itu adalah kewajiban yang ditentukan waktunya atas orang-orang yang beriman.” (QS. An-Nisa: 103)',
            prayedBtn: 'Alhamdulillah, Sudah Salat',
            snoozeBtn: 'Tunda 5 Menit',
            preTitle: (p, m) => `${m} menit menuju waktu ${p}`,
            preDesc: 'Simpan pekerjaanmu sejenak dan bersiap mengambil wudhu.',
            meetingNote: 'Mode Rapat Terdeteksi — Layar tidak dikunci penuh.'
        },
        en: {
            Fajr: 'Fajr', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Isha',
            badge: 'SholatYuk • Time for Prayer',
            heading: (p) => `It is Time for ${p}`,
            autoCloseLabel: 'auto-close',
            adhanPlaying: '🔊 Adhan Playing',
            adhanMuted: '🔇 Adhan Paused',
            adhanTapPlay: '▶️ Play Adhan',
            quote: '“Indeed, prayer has been decreed upon the believers a decree of specified times.” (Quran 4:103)',
            prayedBtn: 'I Have Prayed',
            snoozeBtn: 'Snooze 5 Mins',
            preTitle: (p, m) => `${m} mins until ${p}`,
            preDesc: 'Wrap up your current task and prepare for Wudu.',
            meetingNote: 'Active Meeting Detected — Full-screen lock paused.'
        }
    };

    let pausedMedia = [];
    let countdownInterval = null;
    let adhanAudio = null;

    function pauseActiveMedia() {
        pausedMedia = [];
        document.querySelectorAll('video, audio').forEach((el) => {
            if (!el.paused && !el.ended) {
                el.pause();
                pausedMedia.push(el);
            }
        });
    }

    function resumePausedMedia() {
        pausedMedia.forEach((el) => el.play().catch(() => { }));
        pausedMedia = [];
    }

    function stopAdhanAudio() {
        if (adhanAudio) {
            adhanAudio.pause();
            adhanAudio.src = '';
            adhanAudio = null;
        }
    }

    function playSoftChimeFallback(volume = DEFAULT_VOLUME) {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const notes = [523.25, 659.25, 783.99, 1046.5];
            notes.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.value = freq;
                const start = ctx.currentTime + idx * 0.35;
                gain.gain.setValueAtTime(0.001, start);
                gain.gain.exponentialRampToValueAtTime(Math.max(0.01, volume * 0.3), start + 0.08);
                gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.4);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(start);
                osc.stop(start + 1.45);
            });
        } catch (_) { }
    }

    function startAdhanAudio(t, initialVol = DEFAULT_VOLUME) {
        stopAdhanAudio();
        const safeVol = Math.min(1, Math.max(0, initialVol));
        const toggleBtn = document.getElementById('sy-adhan-toggle');
        const volSlider = document.getElementById('sy-adhan-vol');

        adhanAudio = new Audio(ADHAN_STREAM_URL);
        adhanAudio.volume = safeVol;

        if (volSlider) {
            volSlider.value = String(Math.round(safeVol * 100));
            volSlider.oninput = () => {
                const v = Math.min(1, Math.max(0, Number(volSlider.value) / 100));
                if (adhanAudio) adhanAudio.volume = v;
                chrome.storage.local.get('settings').then(({ settings = {} }) => {
                    settings.adhanVolume = v;
                    chrome.storage.local.set({ settings });
                });
            };
        }

        if (toggleBtn) {
            toggleBtn.onclick = () => {
                if (!adhanAudio) return;
                if (adhanAudio.paused) {
                    adhanAudio.play().then(() => {
                        toggleBtn.textContent = t.adhanPlaying;
                    }).catch(() => { });
                } else {
                    adhanAudio.pause();
                    toggleBtn.textContent = t.adhanMuted;
                }
            };
        }

        adhanAudio.onerror = () => playSoftChimeFallback(safeVol);
        adhanAudio.onended = () => {
            if (toggleBtn) toggleBtn.textContent = t.adhanTapPlay;
        };

        adhanAudio.play()
            .then(() => {
                if (toggleBtn) toggleBtn.textContent = t.adhanPlaying;
            })
            .catch(() => {
                if (toggleBtn) toggleBtn.textContent = t.adhanTapPlay;
                playSoftChimeFallback(safeVol);
            });
    }

    function isDarkTheme(themePref, prayer) {
        if (themePref === 'dark') return true;
        if (themePref === 'light') return false;
        return prayer === 'Maghrib' || prayer === 'Isha' || prayer === 'Fajr';
    }

    function clearCountdown() {
        if (countdownInterval) {
            clearInterval(countdownInterval);
            countdownInterval = null;
        }
    }

    function closeOverlayAndResume() {
        clearCountdown();
        stopAdhanAudio();
        resumePausedMedia();
        const old = document.getElementById('sholatyuk-root');
        if (old) old.remove();
    }

    function removeExisting() {
        clearCountdown();
        stopAdhanAudio();
        const old = document.getElementById('sholatyuk-root');
        if (old) old.remove();
    }

    function formatMMSS(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function startAutoCloseTimer() {
        clearCountdown();
        let remaining = AUTO_CLOSE_SECONDS;
        const radius = 40;
        const circumference = 2 * Math.PI * radius;

        const progressCircle = document.getElementById('sy-ring-prog');
        const timeText = document.getElementById('sy-ring-text');
        if (!progressCircle || !timeText) return;

        progressCircle.style.strokeDasharray = `${circumference}`;
        progressCircle.style.strokeDashoffset = '0';

        countdownInterval = setInterval(() => {
            remaining -= 1;
            if (remaining <= 0) {
                closeOverlayAndResume();
                return;
            }
            timeText.textContent = formatMMSS(remaining);
            const offset = circumference * (1 - remaining / AUTO_CLOSE_SECONDS);
            progressCircle.style.strokeDashoffset = `${offset}`;
        }, 1000);
    }

    function renderReminder(msg, settings) {
        const lang = settings.lang === 'en' ? 'en' : 'id';
        const t = COPY[lang];
        const prayerLabel = t[msg.prayer] || msg.prayer;
        const isMeeting = MEETING_HOSTS.some((h) => window.location.hostname.includes(h));

        removeExisting();
        const root = document.createElement('div');
        root.id = 'sholatyuk-root';
        if (isDarkTheme(settings.theme, msg.prayer)) root.classList.add('sy-dark');

        if (msg.mode === 'pre' || isMeeting) {
            const titleText = msg.mode === 'pre'
                ? t.preTitle(prayerLabel, msg.minutesLeft || 10)
                : t.heading(prayerLabel);
            const descText = isMeeting ? t.meetingNote : t.preDesc;

            root.innerHTML = `
        <div class="sy-banner">
          <div style="font-weight:700;font-size:15px;margin-bottom:4px;">${titleText}</div>
          <div style="font-size:13px;color:var(--sy-muted);margin-bottom:12px;">${descText}</div>
          <button class="sy-btn sy-btn-primary" id="sy-dismiss-banner" style="padding:8px 16px;font-size:12.5px;">OK</button>
        </div>
      `;
            document.body.appendChild(root);
            document.getElementById('sy-dismiss-banner').onclick = removeExisting;
            return;
        }

        const baseName = PRAYER_IMAGE_MAP[msg.prayer] || 'zuhur';
        const jpgUrl = chrome.runtime.getURL(`images/${baseName}.jpg`);
        const pngUrl = chrome.runtime.getURL(`images/${baseName}.png`);
        const resolvedVolume = (typeof settings.adhanVolume === 'number' && settings.adhanVolume !== 0.35)
            ? settings.adhanVolume
            : DEFAULT_VOLUME;

        pauseActiveMedia();
        root.innerHTML = `
      <div class="sy-overlay">
        <div class="sy-split-stage" id="sy-split-stage">
          <div class="sy-poster-box" id="sy-poster-box">
            <div class="sy-poster-inner">
              <img src="${jpgUrl}" alt="${prayerLabel}" class="sy-poster-img" id="sy-poster-img" />
            </div>
          </div>

          <div class="sy-card" id="sy-card-body">
            <span class="sy-badge">${t.badge}</span>
            <h1 class="sy-title">${t.heading(prayerLabel)}</h1>
            <div style="font-size:15px;color:var(--sy-gold);font-weight:700;">${msg.time || ''}</div>

            <div class="sy-ring-wrap">
              <svg class="sy-ring-svg" viewBox="0 0 92 92">
                <circle class="sy-ring-track" cx="46" cy="46" r="40"></circle>
                <circle class="sy-ring-progress" id="sy-ring-prog" cx="46" cy="46" r="40"></circle>
              </svg>
              <div class="sy-ring-label">
                <span class="sy-ring-time" id="sy-ring-text">07:00</span>
                <span class="sy-ring-sub">${t.autoCloseLabel}</span>
              </div>
            </div>

            <div class="sy-audio-pill">
              <button class="sy-audio-toggle" id="sy-adhan-toggle">${t.adhanPlaying}</button>
              <input type="range" id="sy-adhan-vol" class="sy-audio-slider" min="0" max="100" value="50" title="Volume Azan" />
            </div>

            <p class="sy-quote">${t.quote}</p>
            <div class="sy-actions">
              <button class="sy-btn sy-btn-primary" id="sy-prayed">${t.prayedBtn}</button>
              <button class="sy-btn sy-btn-ghost" id="sy-snooze">${t.snoozeBtn}</button>
            </div>
          </div>
        </div>
      </div>
    `;
        document.body.appendChild(root);

        const posterImg = document.getElementById('sy-poster-img');
        const posterBox = document.getElementById('sy-poster-box');
        const splitStage = document.getElementById('sy-split-stage');
        posterImg.onerror = () => {
            if (posterImg.dataset.triedPng !== '1') {
                posterImg.dataset.triedPng = '1';
                posterImg.src = pngUrl;
            } else {
                if (posterBox) posterBox.style.display = 'none';
                if (splitStage) splitStage.classList.add('sy-single-card');
            }
        };

        startAutoCloseTimer();
        startAdhanAudio(t, resolvedVolume);

        document.getElementById('sy-snooze').onclick = () => {
            chrome.runtime.sendMessage({ type: 'SNOOZE_PRAYER', prayer: msg.prayer });
            closeOverlayAndResume();
        };

        document.getElementById('sy-prayed').onclick = () => {
            closeOverlayAndResume();
        };
    }

    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
        if (msg.type === 'TRIGGER_PRAYER') {
            if (msg.settings) {
                renderReminder(msg, msg.settings);
                sendResponse({ ok: true });
                return false;
            }
            chrome.storage.local.get('settings').then(({ settings = {} }) => {
                renderReminder(msg, settings);
                sendResponse({ ok: true });
            });
            return true;
        }
        return false;
    });
})();