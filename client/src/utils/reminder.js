// A medicine stays "Due Now" for this many minutes after its time, then becomes "Missed"
export const DUE_WINDOW_MINUTES = 30;

const pad = (n) => String(n).padStart(2, '0');

// Today's date on the user's own clock, as YYYY-MM-DD
export function localDate(now) {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// The API sends "2026-12-16T00:00:00.000Z"; only the calendar date matters
export const dateOnly = (value) => value.slice(0, 10);

export function getReminderLabel(medicine, now) {
  if (medicine.status === 'Taken') return 'Taken';

  // Without "Z", this is read as the user's local time
  const due = new Date(`${dateOnly(medicine.date)}T${medicine.time}:00`);
  const minutesPast = (now - due) / 60000;

  if (minutesPast < 0) return 'Upcoming';
  if (minutesPast < DUE_WINDOW_MINUTES) return 'Due Now';
  return 'Missed';
}

export function formatTime(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return `${hours % 12 || 12}:${pad(minutes)} ${hours < 12 ? 'AM' : 'PM'}`;
}

export function formatDate(value) {
  return new Date(`${dateOnly(value)}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
