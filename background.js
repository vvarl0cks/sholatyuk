// background.js — SholatYuk Service Worker
if (typeof importScripts === 'function' && typeof PrayerCalc === 'undefined') {
    try {
        importScripts('praytime.js');
    } catch (err) {
        console.warn('SholatYuk: praytime.js import warning:', err);
    }
}

const DEFAULT_SETTINGS = {
    city: 'Samarinda',
    lat: -0.5022,
    lng: 117.1536,
    tz: 8,
    method: 'KEMENAG',
    lang: 'id',
    theme: 'auto',
    adhanVolume: 0.5,
    preAdhanMinutes: 10,
    lastTriggeredKey: ''
};

async function getSettings() {
    const data = await chrome.storage.local.get('settings');
    return { ...DEFAULT_SETTINGS, ...(data.settings || {}) };
}

async function broadcastToActiveTab(payload) {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id || !tab.url || /^(chrome|opera|edge|about|moz-extension):/i.test(tab.url)) {
        return;
    }
    try {
        await chrome.tabs.sendMessage(tab.id, payload);
    } catch (_) {
        try {
            await chrome.scripting.insertCSS({ target: { tabId: tab.id }, files: ['content.css'] });
            await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
            await chrome.tabs.sendMessage(tab.id, payload);
        } catch (err) {
            console.warn('SholatYuk: unable to inject into active tab', err);
        }
    }
}

async function checkPrayerSchedule() {
    if (typeof PrayerCalc === 'undefined') return;

    const settings = await getSettings();
    const now = new Date();
    const dateKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    const times = PrayerCalc.getTimes(now, settings.lat, settings.lng, settings.tz, settings.method);
    const nowMins = now.getHours() * 60 + now.getMinutes();

    for (const [prayer, timeStr] of Object.entries(times)) {
        const [h, m] = timeStr.split(':').map(Number);
        const prayerMins = h * 60 + m;
        const diff = prayerMins - nowMins;

        // 10-minute (or configured) pre-adhan banner
        if (diff === (settings.preAdhanMinutes || 10)) {
            const triggerId = `${dateKey}_${prayer}_pre`;
            if (settings.lastTriggeredKey !== triggerId) {
                settings.lastTriggeredKey = triggerId;
                await chrome.storage.local.set({ settings });
                await broadcastToActiveTab({
                    type: 'TRIGGER_PRAYER',
                    mode: 'pre',
                    isPreview: false,
                    prayer,
                    time: timeStr,
                    minutesLeft: diff,
                    settings
                });
            }
        }

        // 5-minute pre-adhan reminder overlay
        if (diff === 5) {
            const triggerId = `${dateKey}_${prayer}_pre5`;
            if (settings.lastTriggeredKey !== triggerId) {
                settings.lastTriggeredKey = triggerId;
                await chrome.storage.local.set({ settings });
                await broadcastToActiveTab({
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

        // Exact Adhan time overlay
        if (diff === 0) {
            const triggerId = `${dateKey}_${prayer}_full`;
            if (settings.lastTriggeredKey !== triggerId) {
                settings.lastTriggeredKey = triggerId;
                await chrome.storage.local.set({ settings });
                await chrome.alarms.clear('sholatyuk_snooze');
                await broadcastToActiveTab({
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

function ensureMainAlarm() {
    chrome.alarms.get('sholatyuk_check', (alarm) => {
        if (!alarm) {
            chrome.alarms.create('sholatyuk_check', { periodInMinutes: 1 });
        }
    });
}

chrome.runtime.onInstalled.addListener(async () => {
    const existing = await chrome.storage.local.get('settings');
    if (!existing.settings) {
        await chrome.storage.local.set({ settings: DEFAULT_SETTINGS });
    }
    ensureMainAlarm();
    checkPrayerSchedule();
});

chrome.runtime.onStartup.addListener(() => {
    ensureMainAlarm();
    checkPrayerSchedule();
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name === 'sholatyuk_check') {
        await checkPrayerSchedule();
    } else if (alarm.name === 'sholatyuk_snooze') {
        const data = await chrome.storage.local.get(['snoozeTarget', 'settings']);
        if (data.snoozeTarget) {
            const settings = { ...DEFAULT_SETTINGS, ...(data.settings || {}) };
            await broadcastToActiveTab({
                type: 'TRIGGER_PRAYER',
                mode: 'full',
                isPreview: false,
                prayer: data.snoozeTarget.prayer,
                time: data.snoozeTarget.time,
                minutesLeft: 0,
                settings
            });
        }
    }
});

chrome.runtime.onMessage.addListener((msg) => {
    if (!msg) return;
    if (msg.type === 'SNOOZE_PRAYER') {
        chrome.storage.local.set({
            snoozeTarget: { prayer: msg.prayer, time: msg.time }
        });
        chrome.alarms.create('sholatyuk_snooze', { delayInMinutes: 5 });
    } else if (msg.type === 'PRAYED_CONFIRMED') {
        chrome.alarms.clear('sholatyuk_snooze');
        chrome.storage.local.remove('snoozeTarget');
    }
});

ensureMainAlarm();