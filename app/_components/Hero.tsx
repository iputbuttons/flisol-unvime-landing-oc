"use client";

import { useEffect, useState } from "react";
import { useIntersectionObserver } from "./_hooks/useIntersectionObserver";

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const { ref, isIntersecting } = useIntersectionObserver();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isIntersecting) return;
    const duration = 1800;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isIntersecting, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

function AmbientBlob({ className }: { className?: string }) {
  return (
    <div
      className={`absolute rounded-full blur-[100px] opacity-20 pointer-events-none ${className}`}
      style={{ background: "linear-gradient(135deg, #7C5CFF, #A78BFA)" }}
    />
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[90dvh] flex items-center">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-grid opacity-[0.03]" aria-hidden="true" />
      <AmbientBlob className="w-[600px] h-[600px] -top-40 -right-40 animate-blob" />
      <AmbientBlob className="w-[400px] h-[400px] top-1/2 -left-20 animate-blob-slow" />
      <AmbientBlob className="w-[500px] h-[500px] bottom-0 right-1/4 animate-blob-delay" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 sm:py-40 lg:py-48 w-full">
        <div className="flex flex-col items-start gap-10 max-w-4xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border/60 bg-card/40 backdrop-blur-md px-4 py-1.5 text-xs font-mono text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span>~/</span>flisol-unvime-2026_
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight text-foreground leading-[0.95]">
            Software Libre.
            <br />
            <span className="gradient-text text-glow">Para todos.</span>
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-2xl font-light">
            El festival más grande de instalación de software libre en Latinoamérica, ahora en Villa Mercedes, San Luis. Un día completo de charlas, talleres y comunidad.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              Sábado 25 de abril de 2026
            </span>
            <span className="hidden sm:inline text-border">·</span>
            <span className="inline-flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Villa Mercedes, San Luis
            </span>
            <span className="hidden sm:inline text-border">·</span>
            <span className="inline-flex items-center gap-2 text-accent font-semibold">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              Entrada gratuita
            </span>
            <span className="hidden sm:inline text-border">·</span>
            <span className="inline-flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
              Stream online
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="#inscripcion"
              className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-accent px-8 text-base font-semibold text-accent-foreground hover:opacity-90 transition-all duration-500 ease-premium accent-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="font-mono text-sm">$</span> inscribite gratis
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a
              href="#agenda"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-border/60 bg-card/40 backdrop-blur-md px-8 text-base font-medium text-card-foreground hover:bg-card/70 transition-all duration-500 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              ver agenda
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10">
            <div className="flex flex-col gap-1">
              <span className="text-3xl sm:text-4xl font-bold text-foreground tabular-nums tracking-tight">
                <AnimatedNumber value={12} />
              </span>
              <span className="text-sm text-muted-foreground font-medium">charlas</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl sm:text-4xl font-bold text-foreground tabular-nums tracking-tight">
                <AnimatedNumber value={8} />
              </span>
              <span className="text-sm text-muted-foreground font-medium">speakers</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl sm:text-4xl font-bold text-foreground tabular-nums tracking-tight">
                <AnimatedNumber value={3} />
              </span>
              <span className="text-sm text-muted-foreground font-medium">workshops</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl sm:text-4xl font-bold text-foreground tabular-nums tracking-tight">
                <AnimatedNumber value={1} />
              </span>
              <span className="text-sm text-muted-foreground font-medium">install party</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent pointer-events-none" />
    </section>
  );
}
