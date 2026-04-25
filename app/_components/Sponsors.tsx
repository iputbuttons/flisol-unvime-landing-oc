"use client";

import { sponsorTiers, sponsorColors } from "@/app/_data/event";

function SponsorBadge({ name }: { name: string }) {
  const color = sponsorColors[name] || "#64748B";
  return (
    <div
      className="group inline-flex h-14 items-center justify-center rounded-2xl border border-border/60 bg-card/40 backdrop-blur-md px-7 text-sm font-bold text-muted-foreground transition-all duration-500 ease-premium hover:scale-105 hover:text-white card-premium"
      style={{ transitionProperty: "transform, background-color, color, border-color" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor = color;
        (e.currentTarget as HTMLElement).style.borderColor = color;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor = "";
        (e.currentTarget as HTMLElement).style.borderColor = "";
      }}
    >
      {name}
    </div>
  );
}

function MarqueeRow({ sponsors, reverse = false }: { sponsors: string[]; reverse?: boolean }) {
  const duplicated = [...sponsors, ...sponsors, ...sponsors, ...sponsors];
  return (
    <div className="relative overflow-hidden">
      <div
        className={`flex w-max gap-4 animate-marquee ${reverse ? "direction-reverse" : ""}`}
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {duplicated.map((name, i) => (
          <SponsorBadge key={`${name}-${i}`} name={name} />
        ))}
      </div>
    </div>
  );
}

export function Sponsors() {
  const allSponsors = sponsorTiers.flatMap((t) => t.sponsors);

  return (
    <section id="sponsors" className="py-24 sm:py-32 section-glow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4 block">Apoyan</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.05]">
            <span className="gradient-text">Auspiciantes</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Quienes hacen posible el evento.
          </p>
        </div>

        <div className="space-y-10">
          {sponsorTiers.map((tier) => (
            <div key={tier.name} className="text-center">
              <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {tier.name === "Diamond" && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l4 6-10 13L2 9z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>
                )}
                {tier.name}
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {tier.sponsors.map((name) => (
                  <SponsorBadge key={name} name={name} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 space-y-4">
          <MarqueeRow sponsors={allSponsors} />
          <MarqueeRow sponsors={allSponsors} reverse />
        </div>
      </div>
    </section>
  );
}
