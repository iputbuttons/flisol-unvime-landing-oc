"use client";

import { distros, faq } from "@/app/_data/event";
import { AccordionItem } from "./_ui/Accordion";

export function InstallParty() {
  return (
    <section id="install-party" className="py-24 sm:py-32 section-glow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4 block">Instalación</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.05]">
            Install <span className="gradient-text">Party</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Traé tu notebook, te ayudamos a instalar Linux. Trajimos USBs booteables con distros para todos los niveles. Backup recomendado.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {distros.map((distro) => (
            <div
              key={distro.name}
              className="group rounded-2xl border border-border/60 bg-card/40 backdrop-blur-md p-6 card-premium"
            >
              <div
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-white font-bold text-lg shadow-lg transition-transform duration-500 ease-premium group-hover:scale-110"
                style={{ backgroundColor: distro.color }}
              >
                {distro.name[0]}
              </div>
              <h3 className="mt-5 text-lg font-bold text-card-foreground">{distro.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {distro.description}
              </p>
              <div className="mt-5">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                    distro.level === "Principiante"
                      ? "bg-success/10 text-success border border-success/20"
                      : distro.level === "Intermedio"
                      ? "bg-accent/10 text-accent border border-accent/20"
                      : "bg-destructive/10 text-destructive border border-destructive/20"
                  }`}
                >
                  {distro.level}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-bold text-foreground mb-8">Preguntas frecuentes</h3>
          <div className="grid gap-3 max-w-3xl">
            {faq.map((item) => (
              <AccordionItem key={item.question} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
