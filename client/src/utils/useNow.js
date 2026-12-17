import { useEffect, useState } from 'react';

// Current time, refreshed often enough that labels change on time
export function useNow() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  return now;
}
