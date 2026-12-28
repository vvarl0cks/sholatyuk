// background.js — SholatYuk Service Worker (with Side Panel & Safe Import)
try {
    if (typeof importScripts === 'function' && typeof PrayerCalc === 'undefined') {
        importScripts('praytime.js');
    }
} catch (err) {
    console.warn('SholatYuk: failed to import praytime.js:', err);
}

const DEFAULT_SETTINGS = {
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

function ensureMainAlarm() {
    chrome.alarms.get('sholatyuk_check', (alarm) => {
        if (!alarm) {
            chrome.alarms.create('sholatyuk_check', { periodInMinutes: 1 });
        }
    });
}

function enableSidePanel() {
    if (chrome.sidePanel && typeof chrome.sidePanel.setPanelBehavior === 'function') {
        chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch((err) => {
            console.warn('SholatYuk: sidePanel behavior warning:', err);
        });
    }
}

async function sendToActiveTab(payload) {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (!tab?.id || !tab.url || /^(chrome|opera|edge|about|moz-extension):/i.test(tab.url)) {
            return;
        }
        try {
            await chrome.tabs.sendMessage(tab.id, payload);
        } catch (_) {
            await chrome.scripting.insertCSS({ target: { tabId: tab.id }, files: ['content.css'] });
            await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
            await chrome.tabs.sendMessage(tab.id, payload);
        }
    } catch (err) {
        console.warn('SholatYuk: unable to trigger active tab:', err);
    }
}

async function checkPrayerSchedule() {
    if (typeof PrayerCalc === 'undefined') return;

    const data = await chrome.storage.local.get(['settings', 'lastTriggered']);
    const settings = { ...DEFAULT_SETTINGS, ...(data.settings || {}) };
    const lastTriggered = data.lastTriggered || {};

    const now = new Date();
    const dateKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    const nowMinutes = now.getHours() * 60 + now.getMinutes();

    const times = PrayerCalc.getTimes(now, settings.lat, settings.lng, settings.tz, settings.method);

    for (const [prayer, timeStr] of Object.entries(times)) {
        const [h, m] = timeStr.split(':').map(Number);
        const prayerMinutes = h * 60 + m;
        const diff = prayerMinutes - nowMinutes;

        // 10-minute pre-Adhan banner
        if (diff === 10) {
            const key = `${dateKey}_${prayer}_pre10`;
            if (!lastTriggered[key]) {
                lastTriggered[key] = true;
                await chrome.storage.local.set({ lastTriggered });
                await sendToActiveTab({
                    type: 'TRIGGER_PRAYER',
                    mode: 'pre',
                    isPreview: false,
                    prayer,
                    time: timeStr,
                    minutesLeft: 10,
                    settings
                });
            }
        }

        // 5-minute pre-Adhan full overlay
        if (diff === 5) {
            const key = `${dateKey}_${prayer}_pre5`;
            if (!lastTriggered[key]) {
                lastTriggered[key] = true;
                await chrome.storage.local.set({ lastTriggered });
                await sendToActiveTab({
                    type: 'TRIGGER_PRAYER',
                    mode: 'full',
                    isPreview: false,
                    prayer,
                    time: timeStr,
                    minutesLeft: 5,
                    settings
                });
            }
        }

        // Exact Adhan time full overlay
        if (diff === 0) {
            const key = `${dateKey}_${prayer}_exact`;
            if (!lastTriggered[key]) {
                lastTriggered[key] = true;
                await chrome.storage.local.set({ lastTriggered });
                await sendToActiveTab({
                    type: 'TRIGGER_PRAYER',
                    mode: 'full',
                    isPreview: false,
                    prayer,
                    time: timeStr,
                    minutesLeft: 0,
                    settings
                });
            }
        }
    }
}

chrome.runtime.onInstalled.addListener(async () => {
    const existing = await chrome.storage.local.get('settings');
    if (!existing.settings) {
        await chrome.storage.local.set({ settings: DEFAULT_SETTINGS });
    }
    enableSidePanel();
    ensureMainAlarm();
    checkPrayerSchedule();
});

chrome.runtime.onStartup.addListener(() => {
    enableSidePanel();
    ensureMainAlarm();
    checkPrayerSchedule();
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name === 'sholatyuk_check') {
        await checkPrayerSchedule();
    } else if (alarm.name.startsWith('sholatyuk_snooze_')) {
        const [, , prayer, time] = alarm.name.split('_');
        const data = await chrome.storage.local.get('settings');
        const settings = { ...DEFAULT_SETTINGS, ...(data.settings || {}) };
        await sendToActiveTab({
            type: 'TRIGGER_PRAYER',
            mode: 'full',
            isPreview: false,
            prayer,
            time,
            minutesLeft: 0,
            settings
        });
    }
});

chrome.runtime.onMessage.addListener((msg) => {
    if (!msg) return;
    if (msg.type === 'SNOOZE_PRAYER') {
        const alarmName = `sholatyuk_snooze_${msg.prayer}_${msg.time}`;
        chrome.alarms.create(alarmName, { delayInMinutes: 5 });
    }
});

enableSidePanel();
ensureMainAlarm();