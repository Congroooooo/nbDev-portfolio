"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content";
import { useScrollLock } from "@/components/ui/useScrollLock";
import { ContactBlock, NavGroups } from "./Sidebar";

export function MobileNav({ links }: { links: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const btnRef = useRef<HTMLButtonElement>(null);
  useScrollLock(open);

  // Close on route change (pathname is the only external signal here).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <header className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between border-b border-line bg-bg/85 px-5 backdrop-blur">
        <Link href="/" className="font-pixel text-[15px]">
          {site.brand}
        </Link>
        <button
          ref={btnRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen((o) => !o)}
          className="t-cap cursor-pointer rounded-full border border-line-2 px-3 py-1.5 text-fg-2"
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div
        id="mobile-drawer"
        hidden={!open}
        className="fixed inset-x-0 top-14 bottom-0 z-40 overflow-y-auto bg-bg px-5 py-8"
      >
        <nav aria-label="Primary">
          <NavGroups links={links} onNavigate={() => setOpen(false)} />
        </nav>
        <div className="mt-10">
          <ContactBlock />
        </div>
      </div>
      <div className="h-14" aria-hidden />
    </div>
  );
}
