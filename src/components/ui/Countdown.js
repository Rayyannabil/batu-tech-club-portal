"use client";

import { useEffect, useState } from "react";
import { formatNumber, t } from "@/lib/text";

function timeLeft(target) {
  const diff = Math.max(new Date(target).getTime() - Date.now(), 0);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

/** Live countdown to a date, updated every second. */
export default function Countdown({ target }) {
  const [left, setLeft] = useState(() => timeLeft(target));

  useEffect(() => {
    const timer = setInterval(() => setLeft(timeLeft(target)), 1000);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="countdown" role="timer" aria-live="off">
      {["days", "hours", "minutes", "seconds"].map((unit) => (
        <div key={unit} className="countdown-unit">
          <strong>{formatNumber(left[unit], { minimumIntegerDigits: 2 })}</strong>
          <small>{t(`home.countdown.${unit}`)}</small>
        </div>
      ))}
    </div>
  );
}
