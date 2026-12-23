import Link from "next/link";
import type { Experience, Recommendation, Win } from "@/content/types";
import { Chip, SmartLink } from "@/components/ui";

/** "2026 · Role · Company" ruled rows. */
export function ExperienceRows({ items }: { items: Experience[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((e) => (
        <li
          key={`${e.company}-${e.role}`}
          className="grid grid-cols-[56px_1fr] gap-x-4 gap-y-0.5 border-b border-line py-3 text-[13px] sm:grid-cols-[72px_1fr_auto]"
        >
          <span className="t-mono text-[12px] text-mute">{e.dates.match(/\d{4}/)?.[0]}</span>
          <span className="font-semibold text-fg">{e.role}</span>
          <span className="col-start-2 text-fg-2 sm:col-start-auto sm:text-right">{e.company}</span>
        </li>
      ))}
    </ul>
  );
}

export function EducationRows({ items }: { items: { degree: string; school: string; dates: string }[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((e) => (
        <li
          key={e.degree}
          className="grid grid-cols-[56px_1fr] gap-x-4 gap-y-0.5 border-b border-line py-3 text-[13px] sm:grid-cols-[72px_1fr_auto]"
        >
          <span className="t-mono text-[12px] text-mute">{e.dates.match(/\d{4}(?!.*\d{4})/)?.[0]}</span>
          <span className="font-semibold text-fg">{e.degree}</span>
          <span className="col-start-2 text-fg-2 sm:col-start-auto sm:text-right">{e.school}</span>
        </li>
      ))}
    </ul>
  );
}

export function StackChips({ items, more }: { items: string[]; more?: string }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li key={s}>
          <Chip>{s}</Chip>
        </li>
      ))}
      {more ? (
        <li>
          <SmartLink href={more} className="inline-flex">
            <Chip dashed className="hover:text-fg">
              + more
            </Chip>
          </SmartLink>
        </li>
      ) : null}
    </ul>
  );
}

export function WinRows({ items }: { items: Win[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((w) => (
        <li key={w.hackathonId + w.placement} className="border-b border-line">
          <Link
            href={`/hackathons#${w.hackathonId}`}
            className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-0.5 py-3 text-[13px] sm:grid-cols-[132px_1fr_auto]"
          >
            <span className="t-cap text-accent">{w.placement}</span>
            <span className="col-start-1 row-start-2 font-semibold text-fg group-hover:text-accent sm:col-start-auto sm:row-start-auto">
              {w.event}
            </span>
            <span className="t-mono row-span-2 text-[12px] text-mute sm:row-span-1">{w.meta}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function RecommendationCards({ items }: { items: Recommendation[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {items.map((r) => (
        <li key={r.name} className="flex flex-col rounded-[10px] border border-line bg-surface p-5">
          <span aria-hidden className="font-serif text-[28px] leading-none text-mute">
            &ldquo;
          </span>
          <blockquote className="mt-1 line-clamp-6 flex-1 font-serif text-[14px] leading-[1.6] text-fg-2">
            {r.quote}
          </blockquote>
          <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-full border border-line-2 font-mono text-[10px] text-fg-2"
            >
              {r.initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold text-fg">{r.name}</span>
              <span className="t-cap block truncate text-mute">{r.role}</span>
            </span>
          </div>
          {r.placeholder ? (
            <p className="t-cap mt-3 self-start rounded-full border border-dashed border-line-2 px-2 py-0.5 text-mute">
              sample quote
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
