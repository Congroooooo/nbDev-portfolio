"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import type { Certificate } from "@/content/types";
import { Lightbox } from "@/components/ui/Lightbox";

/** Certificate cards that open the shared lightbox. `limit` shows the first n but the lightbox pages through all. */
export function CertificateCards({ items, limit }: { items: Certificate[]; limit?: number }) {
  const [index, setIndex] = useState<number | null>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const opener = useRef(0);
  const shown = limit ? items.slice(0, limit) : items;

  const onClose = useCallback(() => {
    setIndex(null);
    const el = btns.current[opener.current];
    requestAnimationFrame(() => el?.focus());
  }, []);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {shown.map((c, i) => (
          <li key={c.title} className="odd:last:col-span-2 sm:odd:last:col-span-1">
            <button
              type="button"
              ref={(el) => {
                btns.current[i] = el;
              }}
              onClick={() => {
                opener.current = i;
                setIndex(i);
              }}
              aria-label={`View certificate: ${c.title}`}
              className="group flex h-full w-full cursor-pointer flex-col items-center rounded-[10px] border border-line bg-surface p-4 text-center transition-colors hover:border-line-2"
            >
              <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-surface-2">
                <Image
                  src={c.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 200px, 45vw"
                  className="object-cover grayscale transition duration-500 group-hover:grayscale-0"
                />
              </span>
              <span className="mt-3 block text-[13px] leading-snug font-semibold text-fg">{c.title}</span>
              <span className="t-cap mt-1 block text-mute">{c.date}</span>
              <span className="t-cap mt-2 block text-mute group-hover:text-accent">‹ view ›</span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox
        images={items.map((c) => c.image)}
        titles={items.map((c) => c.title)}
        index={index}
        onClose={onClose}
        onIndex={setIndex}
      />
    </>
  );
}
