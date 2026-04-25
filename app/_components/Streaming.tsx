export function Streaming() {
  return (
    <section id="streaming" className="py-24 sm:py-32 section-glow">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4 block">Online</span>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.05]">
          Streaming <span className="gradient-text">online</span>
        </h2>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
          ¿No podés venir? Lo transmitimos en vivo. Sumate desde donde estés y no te pierdas ninguna charla.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-14 items-center gap-3 rounded-2xl bg-[#FF0000] px-8 text-base font-semibold text-white hover:opacity-90 transition-all duration-300 ease-premium shadow-lg shadow-red-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.81zM9.55 15.5V8.5l6.27 3.5-6.27 3.5z"/></svg>
            Ver en YouTube
          </a>
          <a
            href="https://twitch.tv"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-14 items-center gap-3 rounded-2xl bg-[#9146FF] px-8 text-base font-semibold text-white hover:opacity-90 transition-all duration-300 ease-premium shadow-lg shadow-purple-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11.64 5.93h1.43v4.28h-1.43m3.93-4.28h1.43v4.28h-1.43M7 2 3.43 5.57v12.86h4.28V22l3.58-3.57h2.85L20.57 12V2m-1.43 9.29-3.57 3.57h-2.86l-2.5 2.5v-2.5H7.71V3.43h11.43Z"/></svg>
            Ver en Twitch
          </a>
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          Las grabaciones se publican en YouTube 48 hs después del evento.
        </p>
      </div>
    </section>
  );
}
