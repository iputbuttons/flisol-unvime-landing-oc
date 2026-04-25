"use client";

import { useState, useEffect, useCallback } from "react";
import { useTheme } from "./_hooks/useTheme";
import { useFocusTrap } from "./_hooks/useFocusTrap";

const navLinks = [
  { label: "Charlas", href: "#agenda" },
  { label: "Speakers", href: "#speakers" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Inscripción", href: "#inscripcion" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { theme, toggle, mounted } = useTheme();
  const drawerRef = useFocusTrap(drawerOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNav = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setDrawerOpen(false);
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-premium ${
          scrolled
            ? "py-2.5"
            : "py-4"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            className={`flex items-center justify-between rounded-2xl border transition-all duration-500 ease-premium ${
              scrolled
                ? "bg-bg/70 backdrop-blur-xl backdrop-saturate-150 border-border/60 shadow-lg shadow-black/5"
                : "bg-transparent border-transparent"
            }`}
            style={{ padding: scrolled ? "8px 20px" : "12px 20px" }}
          >
            <a href="#" className="flex items-center gap-2 font-mono text-sm font-bold tracking-tight text-foreground">
              <span className="text-accent text-glow">$</span> FLISoL · UNViMe 2026
            </a>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 ease-premium rounded-xl ${
                    activeSection === link.href.replace("#", "")
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {activeSection === link.href.replace("#", "") && (
                    <span className="absolute inset-0 rounded-xl bg-accent/10 -z-10" />
                  )}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggle}
                aria-label={`Cambiar a modo ${theme === "dark" ? "claro" : "oscuro"}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-card/50 text-foreground hover:bg-muted/60 transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {mounted && (
                  <>
                    {theme === "dark" ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                    )}
                  </>
                )}
              </button>

              <a
                href="#inscripcion"
                onClick={(e) => handleNav(e, "#inscripcion")}
                className="hidden md:inline-flex h-9 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-foreground hover:opacity-90 transition-all duration-300 ease-premium accent-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Inscribirme
              </a>

              <button
                onClick={() => setDrawerOpen(true)}
                aria-label="Abrir menú"
                aria-expanded={drawerOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-card/50 text-foreground hover:bg-muted/60 transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <div
            ref={drawerRef}
            className="absolute right-0 top-0 h-full w-80 bg-bg/95 backdrop-blur-xl border-l border-border/60 p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-10">
              <span className="font-mono text-sm font-bold">Menú</span>
              <button
                data-close-drawer
                onClick={() => setDrawerOpen(false)}
                aria-label="Cerrar menú"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className={`px-4 py-3 text-base font-medium rounded-xl transition-all duration-300 ${
                    activeSection === link.href.replace("#", "")
                      ? "bg-accent/10 text-accent"
                      : "text-foreground hover:bg-muted/60"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-8">
              <a
                href="#inscripcion"
                onClick={(e) => handleNav(e, "#inscripcion")}
                className="flex h-12 items-center justify-center rounded-xl bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-all duration-300 accent-glow"
              >
                Inscribirme
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
