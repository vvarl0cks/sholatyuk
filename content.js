// content.js — SholatYuk In-Page Reminder & Twin Split-Card Overlay
(() => {
    if (window.__SHOLATYUK_LOADED__) return;
    window.__SHOLATYUK_LOADED__ = true;

    const ADHAN_ONLINE_SOURCES = {
        Fajr: [
            'https://cdn.aladhan.com/audio/adhans/a1.mp3',
            'https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3e/Adhan_-_Mecca.ogg/Adhan_-_Mecca.ogg.mp3'
        ],
        Default: [
            'https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3e/Adhan_-_Mecca.ogg/Adhan_-_Mecca.ogg.mp3',
            'https://www.islamcan.com/audio/adhan/azan1.mp3',
            'https://cdn.aladhan.com/audio/adhans/a2.mp3'
        ]
    };

    const PRAYER_POSTERS = {
        Fajr: 'images/subuh',
        Dhuhr: 'images/zuhur',
        Asr: 'images/ashar',
        Maghrib: 'images/maghrib',
        Isha: 'images/isya'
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
            adhanPreviewSilent: 'Preview (Tanpa Suara Azan)',
            adhanClickToPlay: 'Klik untuk Putar Azan',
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
            adhanPreviewSilent: 'Preview Mode (Adhan Muted)',
            adhanClickToPlay: 'Click to Play Adhan',
            verse: '“Indeed, prayer has been decreed upon the believers a decree of specified times.” (Quran 4:103)',
            prayedBtn: 'I Have Prayed',
            snoozeBtn: 'Snooze 5 Mins',
            closePreviewBtn: 'Close Preview'
        }
    };

    let activeAudio = null;
    let activeAudioBlobUrl = null;
    let unlockAudioHandler = null;
    let countdownTimer = null;
    let pausedVideos = [];

    function isInActiveMeeting() {
        const host = location.hostname;
        if (host.includes('meet.google.com')) {
            return Boolean(
                document.querySelector(
                    '[data-call-ended="false"], [aria-label*="Leave call"], [aria-label*="Keluar dari panggilan"]'
                )
            );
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

    function stopAdhanAudio() {
        if (unlockAudioHandler) {
            ['pointerdown', 'keydown', 'touchstart'].forEach((evt) =>
                window.removeEventListener(evt, unlockAudioHandler, true)
            );
            unlockAudioHandler = null;
        }
        if (activeAudio) {
            try {
                activeAudio.pause();
                activeAudio.currentTime = 0;
                activeAudio.src = '';
            } catch (_) { }
            activeAudio = null;
        }
        if (activeAudioBlobUrl) {
            URL.revokeObjectURL(activeAudioBlobUrl);
            activeAudioBlobUrl = null;
        }
    }

    async function getOfflineAdhanBlobUrl() {
        const localUrl = chrome.runtime.getURL('audio/azan.mp3');
        const res = await fetch(localUrl);
        if (!res.ok) throw new Error('Local audio/azan.mp3 not found');
        const blob = await res.blob();
        activeAudioBlobUrl = URL.createObjectURL(blob);
        return activeAudioBlobUrl;
    }

    function tryPlayAudioSource(src, volume) {
        return new Promise((resolve, reject) => {
            const audio = new Audio();
            audio.preload = 'auto';
            audio.volume = volume;
            audio.src = src;

            const onError = () => {
                reject(new Error('Audio failed to load: ' + src));
            };

            audio.addEventListener('error', onError, { once: true });

            audio
                .play()
                .then(() => {
                    audio.removeEventListener('error', onError);
                    resolve(audio);
                })
                .catch((err) => {
                    audio.removeEventListener('error', onError);
                    // NotAllowedError means file loaded fine, only blocked by tab autoplay policy
                    if (err && err.name === 'NotAllowedError') {
                        resolve(audio);
                    } else {
                        reject(err);
                    }
                });
        });
    }

    async function startAdhanPlayback({ prayer, volume, onStateChange }) {
        stopAdhanAudio();
        const targetVol = typeof volume === 'number' ? Math.max(0, Math.min(1, volume)) : 0.5;
        const onlineCandidates = prayer === 'Fajr' ? ADHAN_ONLINE_SOURCES.Fajr : ADHAN_ONLINE_SOURCES.Default;
        let audio = null;

        // 1. Try online stream first when online
        if (navigator.onLine) {
            for (const url of onlineCandidates) {
                try {
                    audio = await tryPlayAudioSource(url, targetVol);
                    break;
                } catch (_) {
                    // Try next URL or fall back to local offline file
                }
            }
        }

        // 2. Automatic offline fallback to bundled audio/azan.mp3 via Blob URL
        if (!audio) {
            try {
                const offlineBlobUrl = await getOfflineAdhanBlobUrl();
                audio = await tryPlayAudioSource(offlineBlobUrl, targetVol);
            } catch (err) {
                console.warn('[SholatYuk] Unable to play online or offline audio/azan.mp3:', err);
                if (onStateChange) onStateChange('error');
                return null;
            }
        }

        activeAudio = audio;

        if (audio.paused) {
            if (onStateChange) onStateChange('blocked');
            unlockAudioHandler = () => {
                if (activeAudio && activeAudio.paused) {
                    activeAudio
                        .play()
                        .then(() => {
                            if (onStateChange) onStateChange('playing');
                        })
                        .catch(() => { });
                }
                if (unlockAudioHandler) {
                    ['pointerdown', 'keydown', 'touchstart'].forEach((evt) =>
                        window.removeEventListener(evt, unlockAudioHandler, true)
                    );
                    unlockAudioHandler = null;
                }
            };
            ['pointerdown', 'keydown', 'touchstart'].forEach((evt) =>
                window.addEventListener(evt, unlockAudioHandler, true)
            );
        } else if (onStateChange) {
            onStateChange('playing');
        }

        return audio;
    }

    function cleanupUI(restoreMedia = true) {
        if (countdownTimer) {
            clearInterval(countdownTimer);
            countdownTimer = null;
        }
        stopAdhanAudio();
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
        const posterBase = PRAYER_POSTERS[prayer] || PRAYER_POSTERS.Dhuhr;
        const posterCandidates = [
            chrome.runtime.getURL(`${posterBase}.png`),
            chrome.runtime.getURL(`${posterBase}.jpg`),
            chrome.runtime.getURL(`${posterBase}.jpeg`),
            chrome.runtime.getURL(`${posterBase}.webp`)
        ];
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

        const audioPillHtml = isPreview
            ? `
        <div class="sy-audio-pill">
          <span class="sy-mute-btn" style="cursor:default;">🔇 <span>${t.adhanPreviewSilent}</span></span>
        </div>
      `
            : `
        <div class="sy-audio-pill">
          <button class="sy-mute-btn" id="sy-mute-btn" type="button">🔊 <span id="sy-audio-label">${t.adhanPlaying}</span></button>
          <input type="range" id="sy-vol-slider" class="sy-vol-slider" min="0" max="1" step="0.05" value="${defaultVol}" aria-label="Adhan volume" />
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
            <img id="sy-poster-img" src="${posterCandidates[0]}" alt="${t[prayer]} Poster" class="sy-poster-img" />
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

            ${audioPillHtml}

            <blockquote class="sy-verse">${t.verse}</blockquote>

            ${actionsHtml}
          </div>
        </div>
      </div>
    `;

        document.documentElement.appendChild(host);

        // Fallback extension handler (.png -> .jpg -> .jpeg -> .webp)
        const posterImg = document.getElementById('sy-poster-img');
        let candidateIdx = 0;
        posterImg.onerror = () => {
            candidateIdx += 1;
            if (candidateIdx < posterCandidates.length) {
                posterImg.src = posterCandidates[candidateIdx];
            }
        };

        // Only autoplay Adhan when triggered by real prayer schedule (!isPreview)
        if (!isPreview) {
            const muteBtn = document.getElementById('sy-mute-btn');
            const volSlider = document.getElementById('sy-vol-slider');
            const audioLabel = document.getElementById('sy-audio-label');

            startAdhanPlayback({
                prayer,
                volume: defaultVol,
                onStateChange: (state) => {
                    if (!muteBtn || !audioLabel) return;
                    if (state === 'playing') {
                        muteBtn.firstChild.textContent = '🔊 ';
                        audioLabel.textContent = t.adhanPlaying;
                    } else if (state === 'blocked' || state === 'error') {
                        muteBtn.firstChild.textContent = '🔇 ';
                        audioLabel.textContent = t.adhanClickToPlay;
                    }
                }
            });

            muteBtn.onclick = () => {
                if (!activeAudio) {
                    startAdhanPlayback({
                        prayer,
                        volume: Number(volSlider.value) || defaultVol,
                        onStateChange: (state) => {
                            if (state === 'playing') {
                                muteBtn.firstChild.textContent = '🔊 ';
                                audioLabel.textContent = t.adhanPlaying;
                            }
                        }
                    });
                    return;
                }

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
                    if (v > 0 && activeAudio.paused) {
                        activeAudio.play().catch(() => { });
                    }
                }
                muteBtn.firstChild.textContent = v === 0 ? '🔇 ' : '🔊 ';
                audioLabel.textContent = v === 0 ? t.adhanMuted : t.adhanPlaying;
            };
        }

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