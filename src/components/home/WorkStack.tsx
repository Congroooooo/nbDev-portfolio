"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";
import { cn } from "@/lib/cn";

/** Signed distance from the active card, wrapped so the fan stays balanced. */
function offsetOf(i: number, active: number, n: number) {
  let d = i - active;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
}

export function WorkStack({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const n = projects.length;
  const go = (d: number) => setActive((a) => (a + d + n) % n);

  return (
    <div>
      <div
        className="relative h-[300px] overflow-hidden sm:overflow-visible"
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        {projects.map((p, i) => {
          const d = offsetOf(i, active, n);
          const abs = Math.abs(d);
          const isActive = d === 0;
          return (
            <article
              key={p.slug}
              aria-hidden={!isActive && abs > 1}
              className={cn(
                "absolute top-6 left-1/2 w-[280px] rounded-[12px] border bg-surface p-5 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] transition-[transform,opacity] duration-500 ease-[var(--e-out)]",
                isActive ? "border-line-2" : "border-line",
                abs > 2 && "pointer-events-none opacity-0",
              )}
              style={{
                transform: `translateX(calc(-50% + ${d * 150}px)) translateY(${abs * 18}px) rotate(${d * 9}deg) scale(${1 - abs * 0.06})`,
                zIndex: 10 - abs,
              }}
            >
              <div className="flex flex-wrap gap-1.5">
                {p.award ? (
                  <span className="t-cap rounded-full bg-fg px-2 py-0.5 text-bg">{p.award.split(" — ")[0].split(" · ")[0]}</span>
                ) : null}
                <span className="t-cap rounded-full border border-line-2 px-2 py-0.5 text-mute">
                  {p.category}
                  {p.year ? ` · ${p.year}` : ""}
                </span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                {p.image ? (
                  <span className="relative size-10 shrink-0 overflow-hidden rounded-[8px] border border-line">
                    <Image src={p.image.src} alt="" fill sizes="40px" className="object-cover grayscale" />
                  </span>
                ) : null}
                <h3 className="font-pixel text-[18px] leading-tight">
                  <Link href={`/work/${p.slug}`} tabIndex={isActive ? 0 : -1} className="hover:text-accent">
                    {p.name}
                  </Link>
                </h3>
              </div>
              <p className="mt-3 text-[13px] leading-[1.6] text-fg-2">{p.tagline}</p>
              <div className="mt-4 flex gap-3">
                <Link
                  href={`/work/${p.slug}`}
                  tabIndex={isActive ? 0 : -1}
                  className="t-cap rounded-[6px] border border-line-2 px-2.5 py-1.5 text-fg-2 hover:text-fg"
                >
                  Case study →
                </Link>
                {p.liveUrl ? (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    className="t-cap rounded-[6px] border border-line-2 px-2.5 py-1.5 text-fg-2 hover:text-fg"
                  >
                    Site ↗
                  </a>
                ) : null}
              </div>
              {!isActive ? (
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  tabIndex={abs === 1 ? 0 : -1}
                  aria-label={`Show ${p.name}`}
                  className="absolute inset-0 cursor-pointer rounded-[12px]"
                />
              ) : null}
            </article>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous project"
          className="t-cap cursor-pointer rounded-full border border-line-2 px-3 py-1 text-mute hover:text-fg"
        >
          ←
        </button>
        <p className="t-cap w-16 text-center text-mute" aria-live="polite">
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </p>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next project"
          className="t-cap cursor-pointer rounded-full border border-line-2 px-3 py-1 text-mute hover:text-fg"
        >
          →
        </button>
      </div>
    </div>
  );
}
