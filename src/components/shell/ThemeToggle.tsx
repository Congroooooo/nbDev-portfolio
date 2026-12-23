"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { THEME_KEY, type ThemePref } from "./theme";

const EVENT = "themechange";

function read(): ThemePref {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === "light" || t === "dark" ? t : "system";
  } catch {
    return "system";
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function apply(pref: ThemePref) {
  try {
    if (pref === "system") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, pref);
  } catch {}
  const root = document.documentElement;
  if (pref === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", pref);
  window.dispatchEvent(new Event(EVENT));
}

const options: { pref: ThemePref; label: string; icon: React.ReactNode }[] = [
  {
    pref: "system",
    label: "System theme",
    icon: (
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
        <rect x="2" y="3" width="12" height="8" rx="1" />
        <path d="M6 13.5h4M8 11v2.5" />
      </svg>
    ),
  },
  {
    pref: "light",
    label: "Light theme",
    icon: (
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
        <circle cx="8" cy="8" r="2.8" />
        <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1" />
      </svg>
    ),
  },
  {
    pref: "dark",
    label: "Dark theme",
    icon: (
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
        <path d="M13 9.6A5.5 5.5 0 0 1 6.4 3a5.5 5.5 0 1 0 6.6 6.6Z" />
      </svg>
    ),
  },
];

export function ThemeToggle() {
  // Server and hydrating client both see "system"; the real value follows on the next render.
  const current = useSyncExternalStore(subscribe, read, () => "system" as ThemePref);
  return (
    <div role="group" aria-label="Theme" className="inline-flex items-center gap-0.5 rounded-full border border-line-2 p-0.5">
      {options.map((o) => (
        <button
          key={o.pref}
          type="button"
          aria-label={o.label}
          aria-pressed={current === o.pref}
          title={o.label}
          onClick={() => apply(o.pref)}
          className={cn(
            "grid size-7 cursor-pointer place-items-center rounded-full transition-colors",
            current === o.pref ? "bg-surface-2 text-fg" : "text-mute hover:text-fg",
          )}
        >
          {o.icon}
        </button>
      ))}
    </div>
  );
}
