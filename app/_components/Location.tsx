import { locationInfo, travelOptions } from "@/app/_data/event";

export function Location() {
  return (
    <section id="ubicacion" className="py-24 sm:py-32 section-glow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4 block">Lugar</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.05]">
            <span className="gradient-text">Ubicación</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Av. 25 de Mayo 384, Villa Mercedes, San Luis, Argentina
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 items-start">
          <div className="rounded-3xl border border-border/60 bg-card/30 backdrop-blur-md p-2 overflow-hidden">
            <div className="relative aspect-[4/3] w-full rounded-2xl bg-muted/50 overflow-hidden flex items-center justify-center">
              <svg viewBox="0 0 200 400" className="h-full w-auto text-muted-foreground/30" aria-hidden="true">
                <path
                  d="M95 10 L105 15 L115 30 L120 50 L125 70 L130 90 L135 110 L140 130 L138 150 L135 170 L132 190 L130 210 L128 230 L125 250 L120 270 L115 290 L110 310 L105 330 L100 350 L95 370 L90 380 L85 385 L80 380 L75 370 L70 350 L65 330 L60 310 L55 290 L50 270 L48 250 L50 230 L55 210 L60 190 L65 170 L70 150 L75 130 L80 110 L85 90 L90 70 L92 50 L93 30 Z"
                  fill="currentColor"
                />
                <circle cx="90" cy="195" r="5" className="fill-accent" />
                <circle cx="90" cy="195" r="5" className="fill-accent map-pulse" opacity="0.4" />
              </svg>
              <div className="absolute bottom-5 left-5 rounded-xl bg-card/90 backdrop-blur-md px-4 py-2.5 border border-border/60 text-sm text-card-foreground font-semibold shadow-lg">
                <span className="text-accent font-bold mr-1.5">●</span> Villa Mercedes, San Luis
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur-md p-7">
              <h3 className="text-lg font-bold text-card-foreground mb-3">Dirección</h3>
              <p className="text-muted-foreground">{locationInfo.address}</p>
              <p className="mt-1 text-sm text-muted-foreground">{locationInfo.room}</p>
              <a
                href={locationInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex h-11 items-center gap-2.5 rounded-xl border border-border/60 bg-bg/60 px-5 text-sm font-semibold text-foreground hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Ver en Google Maps
              </a>
            </div>

            <div>
              <h3 className="text-lg font-bold text-foreground mb-5">¿Cómo llegar?</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {travelOptions.map((opt) => (
                  <div
                    key={opt.mode}
                    className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur-md p-5 card-premium"
                  >
                    <div className="flex items-center gap-2.5 text-sm font-bold text-card-foreground">
                      {opt.mode === "Auto" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>
                      )}
                      {opt.mode === "Colectivo" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M6 18v2"/><path d="M18 18v2"/><path d="M6 10h.01"/><path d="M18 10h.01"/></svg>
                      )}
                      {opt.mode === "A pie" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 4v6m-2 2 2 2 2-2"/><circle cx="12" cy="2" r="1"/><path d="M4 22l3-8 2-1 2 5 2-5 2 1 3 8"/></svg>
                      )}
                      {opt.mode}
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                      {opt.description}
                    </p>
                    <div className="mt-3 text-xs font-mono font-bold text-accent">{opt.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
