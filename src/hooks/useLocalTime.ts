import { useEffect, useState } from 'react';

function formatLocalTime(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone,
    }).format(new Date());
  } catch {
    return '';
  }
}

/** Live HH:MM clock for a time zone, refreshed every 30 seconds. */
export function useLocalTime(timeZone: string): string {
  const [time, setTime] = useState(() => formatLocalTime(timeZone));

  useEffect(() => {
    setTime(formatLocalTime(timeZone));
    const timer = window.setInterval(() => setTime(formatLocalTime(timeZone)), 30_000);
    return () => window.clearInterval(timer);
  }, [timeZone]);

  return time;
}
