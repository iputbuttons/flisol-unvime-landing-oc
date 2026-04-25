"use client";

import { useEffect, useRef } from "react";

export function useFocusTrap(isOpen: boolean) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const container = containerRef.current;
    if (!container) return;

    const focusable = container.querySelectorAll<HTMLElement>(
      'a[href], button, textarea, input[type="text"], input[type="email"], input[type="search"], select, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    first?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const closeBtn = container.querySelector<HTMLButtonElement>("[data-close-drawer]");
        closeBtn?.click();
      }
    };

    container.addEventListener("keydown", handleKeyDown);
    container.addEventListener("keydown", handleEscape);
    return () => {
      container.removeEventListener("keydown", handleKeyDown);
      container.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return containerRef;
}
