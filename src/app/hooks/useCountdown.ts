import { useEffect, useState } from "react";

/** "12:34" left until the date, "00:00" when the time is over **/
const useCountdown = (until?: string | Date) => {
  const [now, setNow] = useState<number>(Date.now());

  useEffect(() => {
    if (!until) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [until]);

  const left = until ? Math.max(0, new Date(until).getTime() - now) : 0;
  const minutes = String(Math.floor(left / 60000)).padStart(2, "0");
  const seconds = String(Math.floor((left % 60000) / 1000)).padStart(2, "0");

  return {
    left,
    text: `${minutes}:${seconds}`,
    over: Boolean(until) && left === 0,
  };
};

export default useCountdown;
