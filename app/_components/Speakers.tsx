"use client";

import { useState, useCallback } from "react";
import { speakers, talks } from "@/app/_data/event";
import { getGradientFromName, getInitials } from "./_lib/utils";
import { useFocusTrap } from "./_hooks/useFocusTrap";

function SpeakerModal({
  speaker,
  onClose,
  onViewTalk,
}: {
  speaker: (typeof speakers)[0];
  onClose: () => void;
  onViewTalk: (talkId: string) => void;
}) {
  const ref = useFocusTrap(true);
  const gradient = getGradientFromName(speaker.name);
  const talk = talks.find((t) => t.id === speaker.talkId);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-lg rounded-3xl border border-border/60 bg-card/90 backdrop-blur-xl p-8 shadow-2xl"
      >
        <button
          data-close-drawer
          onClick={onClose}
          aria-label="Cerrar modal"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 hover:bg-muted/60 transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        <div className="flex items-center gap-5">
          <div
            className="flex h-18 w-18 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-lg"
            style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
          >
            {getInitials(speaker.name)}
          </div>
          <div>
            <h3 className="text-xl font-bold text-card-foreground">{speaker.name}</h3>
            <p className="text-sm text-muted-foreground">
              {speaker.role} · {speaker.org}
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-card-foreground">{speaker.bio}</p>

        {talk && (
          <div className="mt-6 rounded-2xl border border-border/60 bg-bg/50 p-5">
            <div className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground mb-2">
              Charla
            </div>
            <div className="text-base font-semibold text-foreground">{talk.title}</div>
            <div className="mt-1 text-sm text-muted-foreground">
              {talk.time} · {talk.duration} · {talk.room}
            </div>
            <button
              onClick={() => {
                onViewTalk(speaker.talkId);
                onClose();
              }}
              className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-xl border border-border/60 bg-card/60 px-4 text-sm font-medium hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Ver mi charla
            </button>
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <a
            href={speaker.github || "#"}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-border/60 bg-bg/60 px-4 text-sm font-medium text-foreground hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
            GitHub
          </a>
          <a
            href={speaker.linkedin || "#"}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-border/60 bg-bg/60 px-4 text-sm font-medium text-foreground hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}

export function Speakers() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleViewTalk = useCallback((talkId: string) => {
    const el = document.getElementById("agenda");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const talkBtn = document.querySelector(`[data-talk-id="${talkId}"]`);
      if (talkBtn && talkBtn instanceof HTMLElement) talkBtn.click();
    }, 600);
  }, []);

  const selected = speakers.find((s) => s.id === selectedId);

  return (
    <section id="speakers" className="py-24 sm:py-32 section-glow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4 block">Oradores</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.05]">
            <span className="gradient-text">Speakers</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl">
            Gente que vive el software libre todos los días.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {speakers.map((speaker) => {
            const gradient = getGradientFromName(speaker.name);
            const talk = talks.find((t) => t.id === speaker.talkId);
            return (
              <button
                key={speaker.id}
                onClick={() => setSelectedId(speaker.id)}
                className="group flex flex-col items-start rounded-2xl border border-border/60 bg-card/40 backdrop-blur-md p-6 text-left card-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl text-lg font-bold text-white shadow-lg transition-all duration-500 ease-premium group-hover:scale-110 group-hover:shadow-xl"
                  style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
                >
                  {getInitials(speaker.name)}
                </div>
                <div className="mt-5 text-base font-bold text-card-foreground">
                  {speaker.name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {speaker.role}
                </div>
                {talk && (
                  <div className="mt-3 text-xs text-accent font-semibold line-clamp-1 bg-accent/10 px-2 py-1 rounded-md">
                    {talk.title}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {selected && (
        <SpeakerModal
          speaker={selected}
          onClose={() => setSelectedId(null)}
          onViewTalk={handleViewTalk}
        />
      )}
    </section>
  );
}
