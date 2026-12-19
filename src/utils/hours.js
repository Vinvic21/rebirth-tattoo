import { hours, business } from "../data/businessInfo.js";

const DAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export function formatTime(min) {
  const h24 = Math.floor(min / 60);
  const m = min % 60;
  const suffix = h24 >= 12 ? "pm" : "am";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return m ? `${h12}:${String(m).padStart(2, "0")} ${suffix}` : `${h12} ${suffix}`;
}

export function formatRange(entry) {
  return `${formatTime(entry.open)} to ${formatTime(entry.close)}`;
}

// Returns the day index and minutes since midnight in the shop's own time zone.
export function shopNow(date = new Date(), timeZone = business.timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t) => parts.find((p) => p.type === t)?.value;
  return {
    day: DAY_INDEX[get("weekday")],
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

export function getStatus(date = new Date(), timeZone = business.timeZone) {
  const { day, minutes } = shopNow(date, timeZone);
  const today = hours.find((h) => h.day === day);
  if (minutes >= today.open && minutes < today.close) {
    return { open: true, today: day, label: `Open now, closes ${formatTime(today.close)}` };
  }
  if (minutes < today.open) {
    return { open: false, today: day, label: `Closed now, opens today at ${formatTime(today.open)}` };
  }
  for (let offset = 1; offset <= 7; offset++) {
    const next = hours.find((h) => h.day === (day + offset) % 7);
    if (next) {
      const when =
        offset === 1 ? "tomorrow" : next.label;
      return { open: false, today: day, label: `Closed now, opens ${when} at ${formatTime(next.open)}` };
    }
  }
  return { open: false, today: day, label: "Closed now" };
}
