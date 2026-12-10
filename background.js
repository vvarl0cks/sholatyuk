// background.js — SholatYuk Cross-Browser Background Worker
if (typeof importScripts === 'function') {
    importScripts('praytime.js');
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

chrome.runtime.onInstalled.addListener(async () => {
    const existing = await chrome.storage.local.get('settings');
    if (!existing.settings) {
        await chrome.storage.local.set({ settings: DEFAULT_SETTINGS });
    } else if (existing.settings.adhanVolume === 0.35 || typeof existing.settings.adhanVolume !== 'number') {
        existing.settings.adhanVolume = 0.5;
        await chrome.storage.local.set({ settings: existing.settings });
    }
    await ensureAlarm();
});

chrome.runtime.onStartup.addListener(async () => {
    await ensureAlarm();
});

async function ensureAlarm() {
    const alarm = await chrome.alarms.get('sholatyuk_tick');
    if (!alarm) {
        chrome.alarms.create('sholatyuk_tick', { periodInMinutes: 1 });
    }
}

chrome.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name === 'sholatyuk_tick') {
        await checkPrayerSchedule();
    } else if (alarm.name.startsWith('sholatyuk_snooze_')) {
        const prayerName = alarm.name.replace('sholatyuk_snooze_', '');
        const { settings = DEFAULT_SETTINGS } = await chrome.storage.local.get('settings');
        const times = PrayerCalc.getTimes(new Date(), settings.lat, settings.lng, settings.tz, settings.method);
        await broadcastToActiveTab({
            type: 'TRIGGER_PRAYER',
            prayer: prayerName,
            time: times[prayerName] || '',
            mode: 'full',
            settings
        });
    }
});

async function checkPrayerSchedule() {
    const { settings = DEFAULT_SETTINGS } = await chrome.storage.local.get('settings');
    const now = new Date();
    const times = PrayerCalc.getTimes(now, settings.lat, settings.lng, settings.tz, settings.method);
    const dateStr = now.toISOString().slice(0, 10);
    const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    for (const [prayer, timeStr] of Object.entries(times)) {
        const triggerKey = `${dateStr}_${prayer}_full`;
        if (currentHHMM === timeStr && settings.lastTriggeredKey !== triggerKey) {
            settings.lastTriggeredKey = triggerKey;
            await chrome.storage.local.set({ settings });
            await broadcastToActiveTab({ type: 'TRIGGER_PRAYER', prayer, time: timeStr, mode: 'full', settings });
            return;
        }

        const preTimeStr = subtractMinutes(timeStr, settings.preAdhanMinutes || 10);
        const preKey = `${dateStr}_${prayer}_pre`;
        if (currentHHMM === preTimeStr && settings.lastTriggeredKey !== preKey) {
            settings.lastTriggeredKey = preKey;
            await chrome.storage.local.set({ settings });
            await broadcastToActiveTab({
                type: 'TRIGGER_PRAYER',
                prayer,
                time: timeStr,
                minutesLeft: settings.preAdhanMinutes || 10,
                mode: 'pre',
                settings
            });
            return;
        }
    }
}

function subtractMinutes(hhmm, mins) {
    const [h, m] = hhmm.split(':').map(Number);
    let total = h * 60 + m - mins;
    if (total < 0) total += 1440;
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

async function broadcastToActiveTab(payload) {
    const tabs = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
    const tab = tabs[0];
    if (!tab?.id || !tab.url || /^(chrome|opera|edge|about|moz-extension):/i.test(tab.url)) return;

    try {
        await chrome.tabs.sendMessage(tab.id, payload);
    } catch (_) {
        try {
            await chrome.scripting.insertCSS({ target: { tabId: tab.id }, files: ['content.css'] });
            await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
            await chrome.tabs.sendMessage(tab.id, payload);
        } catch (_) { }
    }
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg.type === 'SNOOZE_PRAYER') {
        chrome.alarms.create(`sholatyuk_snooze_${msg.prayer}`, { delayInMinutes: 5 });
        sendResponse({ ok: true });
        return false;
    }
    return false;
});

ensureAlarm();