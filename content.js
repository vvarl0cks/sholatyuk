// content.js — SholatYuk In-Page Reminder & Twin Split-Card Overlay
(() => {
    if (window.__SHOLATYUK_LOADED__) return;
    window.__SHOLATYUK_LOADED__ = true;

    const ADHAN_URLS = {
        Fajr: 'https://cdn.aladhan.com/audio/adhans/a1.mp3',
        Default: 'https://cdn.aladhan.com/audio/adhans/a2.mp3'
    };

    const PRAYER_POSTERS = {
        Fajr: ['images/subuh.png', 'images/subuh.jpg', 'images/subuh.webp'],
        Dhuhr: ['images/zuhur.png', 'images/zuhur.jpg', 'images/zuhur.webp'],
        Asr: ['images/ashar.png', 'images/ashar.jpg', 'images/ashar.webp'],
        Maghrib: ['images/maghrib.png', 'images/maghrib.jpg', 'images/maghrib.webp'],
        Isha: ['images/isya.png', 'images/isya.jpg', 'images/isya.webp']
    };

    const TEXT = {
        id: {
            Fajr: 'Subuh',
            Dhuhr: 'Dzuhur',
            Asr: 'Ashar',
            Maghrib: 'Maghrib',
            Isha: 'Isya',
            badge: 'SHOLATYUK • WAKTU SALAT',
            previewBadge: 'SHOLATYUK • MODE PREVIEW',
            preTitle: (p, m) => `${m} Menit Menuju ${p}`,
            preSub: 'Segera simpan pekerjaan dan bersiap untuk berwudhu.',
            fullTitle: (p) => `Saatnya Salat ${p}`,
            autoClose: 'tutup otomatis',
            adhanPlaying: 'Azan Berkumandang',
            adhanMuted: 'Azan Dibisukan',
            verse: '“Sesungguhnya salat itu adalah fardhu yang ditentukan waktunya atas orang-orang yang beriman.” (QS. An-Nisa: 103)',
            prayedBtn: 'Sudah Salat',
            snoozeBtn: 'Tunda 5 Menit',
            closePreviewBtn: 'Tutup Preview'
        },
        en: {
            Fajr: 'Fajr',
            Dhuhr: 'Dhuhr',
            Asr: 'Asr',
            Maghrib: 'Maghrib',
            Isha: 'Isha',
            badge: 'SHOLATYUK • TIME FOR PRAYER',
            previewBadge: 'SHOLATYUK • PREVIEW MODE',
            preTitle: (p, m) => `${m} Mins Until ${p}`,
            preSub: 'Save your progress and prepare for Wudu.',
            fullTitle: (p) => `It is Time for ${p}`,
            autoClose: 'auto-close',
            adhanPlaying: 'Adhan Playing',
            adhanMuted: 'Adhan Muted',
            verse: '“Indeed, prayer has been decreed upon the believers a decree of specified times.” (Quran 4:103)',
            prayedBtn: 'I Have Prayed',
            snoozeBtn: 'Snooze 5 Mins',
            closePreviewBtn: 'Close Preview'
        }
    };

    let activeAudio = null;
    let countdownTimer = null;
    let pausedVideos = [];

    function isInActiveMeeting() {
        const host = location.hostname;
        if (host.includes('meet.google.com')) {
            return Boolean(document.querySelector('[data-call-ended="false"], [aria-label*="Leave call"], [aria-label*="Keluar dari panggilan"]'));
        }
        if (host.includes('zoom.us')) {
            return Boolean(document.querySelector('#wc-footer, .meeting-app'));
        }
        if (host.includes('teams.microsoft.com')) {
            return Boolean(document.querySelector('#hangup-button, [data-tid="call-hangup"]'));
        }
        return false;
    }

    function pausePlayingMedia() {
        pausedVideos = [];
        document.querySelectorAll('video, audio').forEach((el) => {
            if (!el.paused && !el.ended) {
                el.pause();
                pausedVideos.push(el);
            }
        });
    }

    function resumePausedMedia() {
        pausedVideos.forEach((el) => {
            el.play().catch(() => { });
        });
        pausedVideos = [];
    }

    function cleanupUI(restoreMedia = true) {
        if (countdownTimer) {
            clearInterval(countdownTimer);
            countdownTimer = null;
        }
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.src = '';
            activeAudio = null;
        }
        const existing = document.getElementById('sholatyuk-root');
        if (existing) existing.remove();
        if (restoreMedia) resumePausedMedia();
    }

    function showPreAdhanBanner({ prayer, time, minutesLeft = 10, settings }) {
        cleanupUI(false);
        const lang = settings?.lang === 'en' ? 'en' : 'id';
        const t = TEXT[lang];
        const isDark = settings?.theme === 'dark';

        const host = document.createElement('div');
        host.id = 'sholatyuk-root';
        if (isDark) host.classList.add('sy-dark');

        host.innerHTML = `
      <div class="sy-banner" role="status" aria-live="polite">
        <div class="sy-banner-head">
          <span class="sy-pill">${t.badge}</span>
          <button class="sy-close-icon" id="sy-banner-close" aria-label="Close">✕</button>
        </div>
        <div class="sy-banner-title">${t.preTitle(t[prayer], minutesLeft)} <span class="sy-time-gold">(${time})</span></div>
        <div class="sy-banner-sub">${t.preSub}</div>
      </div>
    `;

        document.documentElement.appendChild(host);
        document.getElementById('sy-banner-close').onclick = () => cleanupUI(false);
        setTimeout(() => cleanupUI(false), 30000);
    }

    function loadPosterWithFallback(imgEl, candidates) {
        let idx = 0;
        const tryNext = () => {
            if (idx >= candidates.length) return;
            const path = candidates[idx++];
            try {
                imgEl.src = chrome.runtime.getURL(path);
            } catch (_) {
                // Ignore if extension context was invalidated before tab refresh
            }
        };
        imgEl.onerror = tryNext;
        tryNext();
    }

    function showFullPrayerOverlay({ prayer, time, settings, isPreview = false }) {
        if (!isPreview && isInActiveMeeting()) {
            showPreAdhanBanner({ prayer, time, minutesLeft: 0, settings });
            return;
        }

        cleanupUI(false);
        pausePlayingMedia();

        const lang = settings?.lang === 'en' ? 'en' : 'id';
        const t = TEXT[lang];
        const isDark = settings?.theme === 'dark';
        const posterCandidates = PRAYER_POSTERS[prayer] || PRAYER_POSTERS.Dhuhr;
        const defaultVol = typeof settings?.adhanVolume === 'number' ? settings.adhanVolume : 0.5;

        const actionsHtml = isPreview
            ? `
        <div class="sy-actions">
          <button class="sy-btn sy-btn-secondary" id="sy-close-preview-btn">${t.closePreviewBtn}</button>
        </div>
      `
            : `
        <div class="sy-actions">
          <button class="sy-btn sy-btn-primary sy-btn-rgb" id="sy-prayed-btn">
            <span class="sy-btn-inner">${t.prayedBtn}</span>
          </button>
          <button class="sy-btn sy-btn-secondary" id="sy-snooze-btn">${t.snoozeBtn}</button>
        </div>
      `;

        const host = document.createElement('div');
        host.id = 'sholatyuk-root';
        if (isDark) host.classList.add('sy-dark');

        host.innerHTML = `
      <div class="sy-overlay" role="dialog" aria-modal="true" aria-labelledby="sy-main-title">
        <div class="sy-split-wrap">
          <!-- LEFT CARD: DEDICATED PRAYER POSTER -->
          <div class="sy-card sy-poster-card">
            <img id="sy-poster-img" alt="${t[prayer]} Poster" class="sy-poster-img" />
          </div>

          <!-- RIGHT CARD: PRAYER REMINDER & CONTROLS -->
          <div class="sy-card sy-reminder-card">
            <span class="sy-pill">${isPreview ? t.previewBadge : t.badge}</span>
            <h1 class="sy-main-title" id="sy-main-title">${t.fullTitle(t[prayer])}</h1>
            <div class="sy-main-time">${time}</div>

            <div class="sy-ring-wrap">
              <svg class="sy-ring-svg" width="84" height="84" viewBox="0 0 84 84">
                <circle class="sy-ring-track" cx="42" cy="42" r="36"></circle>
                <circle class="sy-ring-progress" id="sy-ring-progress" cx="42" cy="42" r="36"></circle>
              </svg>
              <div class="sy-ring-center">
                <span class="sy-countdown" id="sy-countdown">07:00</span>
                <span class="sy-autoclose">${t.autoClose}</span>
              </div>
            </div>

            <div class="sy-audio-pill">
              <button class="sy-mute-btn" id="sy-mute-btn" type="button">🔊 <span id="sy-audio-label">${t.adhanPlaying}</span></button>
              <input type="range" id="sy-vol-slider" class="sy-vol-slider" min="0" max="1" step="0.05" value="${defaultVol}" aria-label="Adhan volume" />
            </div>

            <blockquote class="sy-verse">${t.verse}</blockquote>

            ${actionsHtml}
          </div>
        </div>
      </div>
    `;

        document.documentElement.appendChild(host);

        const posterImgEl = document.getElementById('sy-poster-img');
        loadPosterWithFallback(posterImgEl, posterCandidates);

        // Audio Adhan setup (Default 50% volume)
        const audioSrc = prayer === 'Fajr' ? ADHAN_URLS.Fajr : ADHAN_URLS.Default;
        activeAudio = new Audio(audioSrc);
        activeAudio.volume = defaultVol;
        activeAudio.play().catch(() => {
            const label = document.getElementById('sy-audio-label');
            if (label) label.textContent = lang === 'id' ? 'Klik untuk Putar Azan' : 'Click to Play Adhan';
        });

        const muteBtn = document.getElementById('sy-mute-btn');
        const volSlider = document.getElementById('sy-vol-slider');
        const audioLabel = document.getElementById('sy-audio-label');

        muteBtn.onclick = () => {
            if (!activeAudio) return;
            if (activeAudio.paused) {
                activeAudio.play().catch(() => { });
                muteBtn.firstChild.textContent = '🔊 ';
                audioLabel.textContent = t.adhanPlaying;
            } else {
                activeAudio.muted = !activeAudio.muted;
                muteBtn.firstChild.textContent = activeAudio.muted ? '🔇 ' : '🔊 ';
                audioLabel.textContent = activeAudio.muted ? t.adhanMuted : t.adhanPlaying;
            }
        };

        volSlider.oninput = (e) => {
            const v = Number(e.target.value);
            if (activeAudio) {
                activeAudio.volume = v;
                activeAudio.muted = v === 0;
            }
            muteBtn.firstChild.textContent = v === 0 ? '🔇 ' : '🔊 ';
            audioLabel.textContent = v === 0 ? t.adhanMuted : t.adhanPlaying;
        };

        // 7-Minute Countdown Timer (420 seconds)
        const totalSeconds = 420;
        let remaining = totalSeconds;
        const circumference = 2 * Math.PI * 36;
        const progressEl = document.getElementById('sy-ring-progress');
        const countdownEl = document.getElementById('sy-countdown');
        progressEl.style.strokeDasharray = `${circumference}`;

        countdownTimer = setInterval(() => {
            remaining -= 1;
            if (remaining <= 0) {
                cleanupUI(true);
                return;
            }
            const mins = String(Math.floor(remaining / 60)).padStart(2, '0');
            const secs = String(remaining % 60).padStart(2, '0');
            countdownEl.textContent = `${mins}:${secs}`;
            const offset = circumference * (1 - remaining / totalSeconds);
            progressEl.style.strokeDashoffset = `${offset}`;
        }, 1000);

        if (isPreview) {
            document.getElementById('sy-close-preview-btn').onclick = () => {
                cleanupUI(true);
            };
        } else {
            document.getElementById('sy-prayed-btn').onclick = () => {
                chrome.runtime.sendMessage({ type: 'PRAYED_CONFIRMED', prayer }).catch(() => { });
                cleanupUI(true);
            };

            document.getElementById('sy-snooze-btn').onclick = () => {
                chrome.runtime.sendMessage({ type: 'SNOOZE_PRAYER', prayer, time }).catch(() => { });
                cleanupUI(true);
            };
        }
    }

    chrome.runtime.onMessage.addListener((msg) => {
        if (!msg || msg.type !== 'TRIGGER_PRAYER') return;
        if (msg.mode === 'pre') {
            showPreAdhanBanner(msg);
        } else if (msg.mode === 'full') {
            showFullPrayerOverlay(msg);
        }
    });
})();