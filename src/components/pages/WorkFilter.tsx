"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects, workPage } from "@/content";
import { cn } from "@/lib/cn";

type Filter = (typeof workPage.filters)[number];

export function WorkFilter() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {workPage.filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "t-cap cursor-pointer rounded-full border px-3 py-1.5 transition-colors",
              filter === f ? "border-fg bg-fg text-bg" : "border-line-2 text-mute hover:text-fg",
            )}
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="border-t border-line" data-testid="work-list">
        {shown.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link href={`/work/${p.slug}`} className="group grid grid-cols-[56px_1fr_auto] items-center gap-4 py-4">
              <span className="relative block size-14 overflow-hidden rounded-[8px] border border-line bg-surface">
                {p.image ? (
                  <Image src={p.image.src} alt="" fill sizes="56px" className="object-cover grayscale group-hover:grayscale-0" />
                ) : (
                  <span aria-hidden className="grid h-full place-items-center font-pixel text-[14px] text-mute">
                    {p.name.slice(0, 2)}
                  </span>
                )}
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold text-fg group-hover:text-accent">{p.name}</span>
                <span className="block truncate text-[13px] text-fg-2">{p.tagline}</span>
              </span>
              <span className="t-cap text-right text-mute">
                {p.category}
                {p.year ? <span className="block">{p.year}</span> : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
