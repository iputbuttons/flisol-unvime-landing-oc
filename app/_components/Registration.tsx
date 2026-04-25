"use client";

import { useState, useCallback } from "react";
import { Input } from "./_ui/Input";
import { Button } from "./_ui/Button";
import { toast } from "./_ui/Toast";
import { generateICS, downloadICS } from "./_lib/utils";

interface FormErrors {
  name?: string;
  email?: string;
  city?: string;
}

function launchConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#7C5CFF", "#A78BFA", "#1E293B", "#3B82F6", "#10B981", "#EF4444"];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement("div");
    el.className = "confetti-piece";
    el.style.left = `${Math.random() * 100}vw`;
    el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    el.style.width = `${Math.random() * 8 + 6}px`;
    el.style.height = `${Math.random() * 8 + 6}px`;
    el.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    el.style.animationDuration = `${Math.random() * 2 + 2}s`;
    el.style.animationDelay = `${Math.random() * 0.5}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4500);
  }
}

export function Registration() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [interests, setInterests] = useState({ talks: false, workshops: false, install: false });

  const validate = useCallback(
    (form: HTMLFormElement): boolean => {
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const city = String(data.get("city") || "").trim();
      const next: FormErrors = {};

      if (!name || name.length < 2) next.name = "Ingresá tu nombre completo.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Ingresá un email válido.";
      if (!city || city.length < 2) next.city = "Ingresá tu ciudad.";

      setErrors(next);
      return Object.keys(next).length === 0;
    },
    []
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
      const form = e.currentTarget.form;
      if (!form) return;
      validate(form);
    },
    [validate]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      if (!validate(form)) return;

      const honeypot = String(new FormData(form).get("website") || "");
      if (honeypot) return;

      setStatus("loading");
      await new Promise((r) => setTimeout(r, 1200));
      setStatus("success");
      launchConfetti();
      toast("¡Inscripción exitosa! Te esperamos en el FLISoL.", "success");
    },
    [validate]
  );

  const handleAddToCalendar = () => {
    const ics = generateICS({
      title: "FLISoL UNViMe 2026",
      start: new Date(2026, 3, 25, 9, 0, 0),
      end: new Date(2026, 3, 25, 18, 0, 0),
      description: "Festival Latinoamericano de Instalación de Software Libre - Edición UNViMe. Entrada libre y gratuita.",
      location: "Av. 25 de Mayo 384, Villa Mercedes, San Luis, Argentina",
    });
    downloadICS("flisol-unvime-2026.ics", ics);
  };

  if (status === "success") {
    return (
      <section id="inscripcion" className="py-24 sm:py-32">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-accent/10 text-accent mb-8 accent-glow">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h2 className="text-4xl font-extrabold text-foreground tracking-tight">¡Estás inscripto!</h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Te esperamos el sábado 25 de abril de 2026 en Villa Mercedes. Guardá la fecha en tu calendario.
          </p>
          <Button onClick={handleAddToCalendar} className="mt-8 accent-glow" size="lg">
            Agregar al calendario
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section id="inscripcion" className="py-24 sm:py-32 section-glow">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-4 block">Reservá tu lugar</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.05]">
            <span className="gradient-text">Inscripción</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Entrada libre y gratuita. Reservá tu lugar para recibir novedades.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-border/60 bg-card/40 backdrop-blur-md p-7 sm:p-10 space-y-6"
          noValidate
        >
          <Input label="Nombre completo" name="name" placeholder="Tu nombre" required error={errors.name} onBlur={handleBlur} />
          <Input label="Email" name="email" type="email" placeholder="tu@email.com" required error={errors.email} onBlur={handleBlur} />
          <Input label="Ciudad" name="city" placeholder="Villa Mercedes" required error={errors.city} onBlur={handleBlur} />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="level" className="text-sm font-semibold text-foreground">
              Nivel de conocimiento
            </label>
            <select
              id="level"
              name="level"
              className="h-12 w-full rounded-xl border border-border/60 bg-card/60 px-4 text-base text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-300"
            >
              <option value="principiante">Principiante</option>
              <option value="intermedio">Intermedio</option>
              <option value="avanzado">Avanzado</option>
            </select>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-foreground mb-4">Me interesan</legend>
            <div className="flex flex-wrap gap-3">
              {[
                { key: "talks", label: "Charlas" },
                { key: "workshops", label: "Workshops" },
                { key: "install", label: "Install Party" },
              ].map((item) => (
                <label
                  key={item.key}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-border/60 bg-bg/60 px-4 py-2.5 text-sm text-foreground hover:bg-muted/40 transition-all duration-300 has-[:checked]:border-accent/40 has-[:checked]:bg-accent/10"
                >
                  <input
                    type="checkbox"
                    name={item.key}
                    checked={interests[item.key as keyof typeof interests]}
                    onChange={(e) =>
                      setInterests((prev) => ({ ...prev, [item.key]: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-border text-accent focus:ring-accent"
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="flex items-start gap-3 text-sm text-muted-foreground cursor-pointer">
            <input
              type="checkbox"
              name="consent"
              required
              className="mt-0.5 h-4 w-4 rounded border-border text-accent focus:ring-accent"
            />
            <span>Consiento que me envíen updates sobre el evento.</span>
          </label>

          <div className="absolute left-0 top-0 h-0 w-0 overflow-hidden opacity-0" aria-hidden="true">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          <Button
            type="submit"
            disabled={status === "loading"}
            className="w-full accent-glow"
            size="lg"
          >
            {status === "loading" ? (
              <span className="inline-flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
                Enviando...
              </span>
            ) : (
              "Confirmar inscripción"
            )}
          </Button>
        </form>
      </div>
    </section>
  );
}
