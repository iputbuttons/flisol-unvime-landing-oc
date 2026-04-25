"use client";

import { useState, useMemo } from "react";
import { talks, type Track } from "@/app/_data/event";
import { generateICS, downloadICS } from "./_lib/utils";

const tracks: Track[] = ["Todas", "IA", "Linux / Sysadmin", "Lenguajes", "Comunidad", "Workshops"];

function TalkRow({
  talk,
  isExpanded,
  onToggle,
}: {
  talk: (typeof talks)[0];
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const handleAddToCalendar = () => {
    const [hour, minute] = talk.time.split(":").map(Number);
    const start = new Date(2026, 3, 25, hour, minute, 0);
    const end = new Date(start.getTime() + (talk.duration.includes("60") ? 60 : talk.duration.includes("30") ? 30 : 45) * 60000);

    const ics = generateICS({
      title: talk.title,
      start,
      end,
      description: `${talk.abstract}\n\nSpeaker: ${talk.speaker}\nNivel: ${talk.level}\nAula: ${talk.room}`,
      location: talk.room,
    });
    downloadICS(`flisol-2026-${talk.id}.ics`, ics);
  };

  return (
    <div className="border-b border-border/40 last:border-b-0">
      <button
        data-talk-id={talk.id}
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="flex w-full flex-col gap-2 px-5 py-5 text-left transition-all duration-300 ease-premium hover:bg-accent/5 sm:flex-row sm:items-center sm:gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <span className="min-w-[72px] text-sm font-mono font-bold text-accent tabular-nums">{talk.time}</span>
        <div className="flex-1 min-w-0">
          <div className="text-base font-semibold text-foreground truncate">{talk.title}</div>
          <div className="text-sm text-muted-foreground mt-0.5">
            {talk.speaker} · {talk.duration}
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="inline-flex rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground border border-border/40">
            {talk.track}
          </span>
          <span
            aria-hidden="true"
            className={`text-muted-foreground transition-transform duration-300 ease-premium ${isExpanded ? "rotate-180" : ""}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
          </span>
        </div>
      </button>

      <div
        className="grid transition-[grid-template-rows] duration-500 ease-premium"
        style={{ gridTemplateRows: isExpanded ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-6">
            <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-md p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-card-foreground">{talk.abstract}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <strong className="text-foreground">Nivel:</strong> {talk.level}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <strong className="text-foreground">Aula:</strong> {talk.room}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <strong className="text-foreground">Requisitos:</strong> {talk.prerequisites}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {talk.tags.map((tag) => (
                  <span key={tag} className="text-xs font-mono text-accent bg-accent/10 px-2 py-0.5 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-5">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCalendar();
                  }}
                  className="group inline-flex h-10 items-center gap-2 rounded-xl border border-border/60 bg-bg/60 px-4 text-sm font-medium text-foreground hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  Agregar a mi calendario
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Agenda() {
  const [activeTrack, setActiveTrack] = useState<Track>("Todas");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(
    () => (activeTrack === "Todas" ? talks : talks.filter((t) => t.track === activeTrack)),
    [activeTrack]
  );

  return (
    <section id="agenda" className="py-24 sm:py-32 section-glow">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4 block">Programa</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.05]">
            Charlas y <span className="gradient-text">talleres</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl">
            Sesiones a lo largo del día. Sumate a las que te interesen.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {tracks.map((track) => (
            <button
              key={track}
              onClick={() => setActiveTrack(track)}
              aria-pressed={activeTrack === track}
              className={`inline-flex h-10 items-center rounded-xl px-4 text-sm font-semibold transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                activeTrack === track
                  ? "bg-accent text-accent-foreground accent-glow"
                  : "border border-border/60 bg-card/40 backdrop-blur-md text-card-foreground hover:bg-card/70"
              }`}
            >
              {track}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-border/60 bg-card/30 backdrop-blur-md overflow-hidden">
          {filtered.map((talk) => (
            <TalkRow
              key={talk.id}
              talk={talk}
              isExpanded={expandedId === talk.id}
              onToggle={() => setExpandedId(expandedId === talk.id ? null : talk.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
