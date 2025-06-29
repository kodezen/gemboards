export function combineDateTimeToISO({ dateParam, time }) {
  if (!dateParam || !time) return '';

  // Extract time parts
  const [rawTime, period] = time.split(' ');
  let [hours, minutes] = rawTime.split(':').map(Number);

  // Convert to 24-hour format
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  // Build local ISO-like string with fixed offset (+06:00)
  const date = new Date(`${dateParam}T${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00`);

  // Format to 'YYYY-MM-DDTHH:mm:ss+06:00'
  const pad = (n) => String(n).padStart(2, '0');
  const isoString =
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(hours)}:${pad(minutes)}:00+06:00`;

  return isoString;
}
