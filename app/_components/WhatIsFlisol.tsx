"use client";

import { useIntersectionObserver } from "./_hooks/useIntersectionObserver";

function StatCard({ number, label }: { number: string; label: string }) {
  const { ref, isIntersecting } = useIntersectionObserver();
  return (
    <div
      ref={ref}
      className={`group rounded-2xl border border-border/60 bg-card/50 backdrop-blur-md p-6 transition-all duration-700 ease-premium hover:border-accent/30 hover:bg-card/70 card-premium ${
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <div className="text-3xl sm:text-4xl font-extrabold gradient-text tabular-nums tracking-tight">{number}</div>
      <div className="mt-2 text-sm text-muted-foreground font-medium">{label}</div>
    </div>
  );
}

export function WhatIsFlisol() {
  const { ref, isIntersecting } = useIntersectionObserver();

  return (
    <section id="que-es" className="relative py-24 sm:py-32 section-glow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-start">
          <div
            ref={ref}
            className={`transition-all duration-1000 ease-premium ${
              isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4 block">Sobre el evento</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.05]">
              ¿Qué es <span className="gradient-text">FLISoL?</span>
            </h2>
            <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed text-lg">
              <p>
                El <strong className="text-foreground">Festival Latinoamericano de Instalación de Software Libre</strong> es el evento de difusión de Software Libre más grande del mundo. Desde 2005, cada año en simultáneo en más de 200 ciudades de Latinoamérica, miles de voluntarios organizan jornadas para instalar software libre, dar charlas y construir comunidad.
              </p>
              <p>
                En esta edición, la <strong className="text-foreground">Universidad Nacional de Villa Mercedes</strong> abre sus puertas para recibir a estudiantes, profesionales, curiosos y entusiastas de toda la región. El espíritu es el mismo desde hace dos décadas: compartir conocimiento sin barreras, sin costos y sin límites.
              </p>
              <p>
                El día del evento vas a encontrar charlas técnicas, talleres prácticos, un install party donde te ayudamos a instalar Linux en tu máquina, espacios de networking y mucha comunidad. Todo gratuito, todo abierto.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:gap-5">
            <StatCard number="Desde 2005" label="Más de 20 años de historia" />
            <StatCard number="+200" label="Ciudades cada año" />
            <StatCard number="100%" label="Comunitario y gratuito" />
          </div>
        </div>
      </div>
    </section>
  );
}
