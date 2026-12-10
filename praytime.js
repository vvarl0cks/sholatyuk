// praytime.js — Offline Astronomical Prayer Calculator
const PrayerCalc = (() => {
    const METHODS = {
        KEMENAG: { name: 'Kemenag RI', fajr: 20, isha: 18, maghribOffset: 2, dhuhrOffset: 2 },
        MWL: { name: 'Muslim World League', fajr: 18, isha: 17, maghribOffset: 0, dhuhrOffset: 0 },
        ISNA: { name: 'ISNA', fajr: 15, isha: 15, maghribOffset: 0, dhuhrOffset: 0 },
        MAKKAH: { name: 'Umm al-Qura', fajr: 18.5, ishaMin: 90, maghribOffset: 0, dhuhrOffset: 0 }
    };

    const dtr = (d) => (d * Math.PI) / 180.0;
    const rtd = (r) => (r * 180.0) / Math.PI;
    const fixAngle = (a) => a - 360.0 * Math.floor(a / 360.0);
    const fixHour = (a) => a - 24.0 * Math.floor(a / 24.0);

    function julianDate(year, month, day) {
        if (month <= 2) {
            year -= 1;
            month += 12;
        }
        const A = Math.floor(year / 100);
        const B = 2 - A + Math.floor(A / 4);
        return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
    }

    function sunPosition(jd) {
        const D = jd - 2451545.0;
        const g = fixAngle(357.529 + 0.98560028 * D);
        const q = fixAngle(280.459 + 0.98564736 * D);
        const L = fixAngle(q + 1.915 * Math.sin(dtr(g)) + 0.020 * Math.sin(dtr(2 * g)));
        const e = 23.439 - 0.00000036 * D;
        const RA = rtd(Math.atan2(Math.cos(dtr(e)) * Math.sin(dtr(L)), Math.cos(dtr(L)))) / 15.0;
        const decl = rtd(Math.asin(Math.sin(dtr(e)) * Math.sin(dtr(L))));
        const eqt = q / 15.0 - fixHour(RA);
        return { decl, eqt };
    }

    function computeTime(jd, lat, angle, direction) {
        const { decl, eqt } = sunPosition(jd);
        const noon = fixHour(12 - eqt);
        const num = -Math.sin(dtr(angle)) - Math.sin(dtr(decl)) * Math.sin(dtr(lat));
        const den = Math.cos(dtr(decl)) * Math.cos(dtr(lat));
        const val = Math.max(-1, Math.min(1, num / den));
        const t = rtd(Math.acos(val)) / 15.0;
        return noon + (direction === 'ccw' ? -t : t);
    }

    function computeAsr(jd, lat, factor = 1) {
        const { decl, eqt } = sunPosition(jd);
        const noon = fixHour(12 - eqt);
        const angle = -rtd(Math.atan(1 / (factor + Math.tan(dtr(Math.abs(lat - decl))))));
        const num = -Math.sin(dtr(angle)) - Math.sin(dtr(decl)) * Math.sin(dtr(lat));
        const den = Math.cos(dtr(decl)) * Math.cos(dtr(lat));
        const t = rtd(Math.acos(Math.max(-1, Math.min(1, num / den)))) / 15.0;
        return noon + t;
    }

    function formatHHMM(hoursFloat) {
        const totalMinutes = Math.round(fixHour(hoursFloat) * 60);
        const hh = Math.floor(totalMinutes / 60) % 24;
        const mm = totalMinutes % 60;
        return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    }

    function getTimes(dateObj, lat, lng, tzOffsetHours, methodKey = 'KEMENAG') {
        const method = METHODS[methodKey] || METHODS.KEMENAG;
        const jd = julianDate(dateObj.getFullYear(), dateObj.getMonth() + 1, dateObj.getDate()) - lng / (15 * 24);
        const { eqt } = sunPosition(jd + 0.5);
        const noon = fixHour(12 - eqt);

        const shift = tzOffsetHours - lng / 15.0;
        const fajr = computeTime(jd + 0.2, lat, method.fajr, 'ccw') + shift;
        const dhuhr = noon + shift + (method.dhuhrOffset || 0) / 60;
        const asr = computeAsr(jd + 0.6, lat, 1) + shift;
        const maghrib = computeTime(jd + 0.75, lat, 0.833, 'cw') + shift + (method.maghribOffset || 0) / 60;
        const isha = method.ishaMin
            ? maghrib + method.ishaMin / 60
            : computeTime(jd + 0.8, lat, method.isha, 'cw') + shift;

        return {
            Fajr: formatHHMM(fajr),
            Dhuhr: formatHHMM(dhuhr),
            Asr: formatHHMM(asr),
            Maghrib: formatHHMM(maghrib),
            Isha: formatHHMM(isha)
        };
    }

    return { getTimes, METHODS };
})();