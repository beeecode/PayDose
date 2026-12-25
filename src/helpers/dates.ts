// The week in the order we show it. Each number is the one JavaScript uses.
export const week = [
  { number: 1, short: 'Mo', name: 'Monday' },
  { number: 2, short: 'Tu', name: 'Tuesday' },
  { number: 3, short: 'We', name: 'Wednesday' },
  { number: 4, short: 'Th', name: 'Thursday' },
  { number: 5, short: 'Fr', name: 'Friday' },
  { number: 6, short: 'Sa', name: 'Saturday' },
  { number: 0, short: 'Su', name: 'Sunday' },
];

// Removes the time, so two dates can be compared.
export function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

// The Sunday that ends the week of this date. A week runs from Monday to Sunday.
export function endOfWeek(date: Date) {
  return addDays(date, (7 - date.getDay()) % 7);
}

// The same day, with the hours and minutes of another date.
export function setTime(day: Date, time: Date) {
  return new Date(
    day.getFullYear(),
    day.getMonth(),
    day.getDate(),
    time.getHours(),
    time.getMinutes(),
  );
}

export function addMonths(date: Date, months: number) {
  return new Date(date.getFullYear(), date.getMonth() + months, date.getDate());
}

// 1 January 2027
export function formatDate(date: Date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

// 1 January
export function formatDayAndMonth(date: Date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
}

// Friday, 1 January
export function formatDayName(date: Date) {
  const name = week.find(({ number }) => number === date.getDay())?.name;
  return `${name}, ${formatDayAndMonth(date)}`;
}

// January 2027
export function formatMonth(date: Date) {
  return date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

// 1 Jan
export function formatShortDate(date: Date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

// 1 Jan – 3 Feb. The plan ends the day before payday.
export function formatPlanDates(start: Date, payday: Date) {
  const first = formatShortDate(start);
  const last = formatShortDate(addDays(payday, -1));
  return first === last ? first : `${first} – ${last}`;
}

// 6:00 AM
export function formatTime(time: Date) {
  const hours = time.getHours();
  const minutes = String(time.getMinutes()).padStart(2, '0');
  return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`;
}

// 11 Jan 2027 · 6:00 AM
export function formatDateAndTime(date: Date) {
  return `${formatShortDate(date)} ${date.getFullYear()} · ${formatTime(date)}`;
}

// Lists the travel days from the start date to the day before payday.
export function getTravelDays(start: Date, payday: Date, days: number[]) {
  const travelDays: Date[] = [];

  for (let date = start; date < payday; date = addDays(date, 1)) {
    if (days.includes(date.getDay())) travelDays.push(date);
  }
  return travelDays;
}
