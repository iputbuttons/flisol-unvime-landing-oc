"use client";

import { useEffect, useState, useRef } from "react";

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
  hasEnded: boolean;
}

export function useCountdown(targetDate: Date, endDate: Date): Countdown {
  const calculate = (): Countdown => {
    const now = Date.now();
    const start = targetDate.getTime();
    const end = endDate.getTime();

    if (now >= start && now < end) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true, hasEnded: false };
    }
    if (now >= end) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: false, hasEnded: true };
    }

    const diff = start - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds, isLive: false, hasEnded: false };
  };

  const [countdown, setCountdown] = useState<Countdown>(calculate);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCountdown(calculate());
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [targetDate.toISOString(), endDate.toISOString()]);

  return countdown;
}
