

// Hilfsfunktion: Formatiert YYYY-MM-DD lesbar auf Deutsch
export function formatGermanDate(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  
  // Fallback, falls Datum ungültig ist
  if (isNaN(dateObj.getTime())) return isoDate;

  return dateObj.toLocaleDateString('de-DE', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

// Hilfsfunktion: String "HH:MM" zu Date-Objekt (für den Picker)
export function timeStringToDate(timeStr) {
  const [hours, minutes] = timeStr.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

// Hilfsfunktion: Date-Objekt zu String "HH:MM"
const formatTime = (date) => {
  return date.toLocaleTimeString('de-DE', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
};
