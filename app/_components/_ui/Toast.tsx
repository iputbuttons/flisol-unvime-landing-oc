"use client";

import { useEffect, useState } from "react";

interface Toast {
  id: string;
  message: string;
  type?: "success" | "error" | "info";
}

let listeners: ((toasts: Toast[]) => void)[] = [];
let toasts: Toast[] = [];

function notify() {
  listeners.forEach((l) => l([...toasts]));
}

export function toast(message: string, type: Toast["type"] = "info") {
  const id = `${Date.now()}-${Math.random()}`;
  toasts = [...toasts, { id, message, type }];
  notify();
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    notify();
  }, 4000);
}

export function ToastContainer() {
  const [list, setList] = useState<Toast[]>([]);

  useEffect(() => {
    listeners.push(setList);
    return () => {
      listeners = listeners.filter((l) => l !== setList);
    };
  }, []);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2"
    >
      {list.map((t) => (
        <div
          key={t.id}
          className={`rounded-lg px-4 py-3 shadow-lg border text-sm font-medium animate-in slide-in-from-bottom-2 ${
            t.type === "success"
              ? "bg-success/10 border-success/20 text-success"
              : t.type === "error"
              ? "bg-destructive/10 border-destructive/20 text-destructive"
              : "bg-card border-border text-card-foreground"
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
