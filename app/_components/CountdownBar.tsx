"use client";

import { EVENT_DATE, EVENT_END } from "@/app/_data/event";
import { useCountdown } from "./_hooks/useCountdown";

export function CountdownBar() {
  const { days, hours, minutes, seconds, isLive, hasEnded } = useCountdown(EVENT_DATE, EVENT_END);

  if (hasEnded) {
    return (
      <div className="w-full bg-accent text-white text-center py-2 text-sm font-semibold tracking-wide">
        Gracias por ser parte del FLISoL UNViMe 2026 · Nos vemos el año que viene
      </div>
    );
  }

  if (isLive) {
    return (
      <div className="w-full bg-accent text-white text-center py-2 text-sm font-semibold flex items-center justify-center gap-2.5 tracking-wide">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
        </span>
        EN VIVO ahora →
        <a href="#streaming" className="underline underline-offset-2 font-bold">
          Ver el stream
        </a>
      </div>
    );
  }

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="w-full bg-primary text-white text-center py-2 text-sm font-mono tracking-wider">
      <span className="font-medium">Faltan</span>{" "}
      <span className="tabular-nums font-bold">
        {days}d {pad(hours)}:{pad(minutes)}:{pad(seconds)}
      </span>{" "}
      <span className="font-medium">para el FLISoL</span>
    </div>
  );
}
