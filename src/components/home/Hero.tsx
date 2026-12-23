import Image from "next/image";
import { badges, hero, site, stats } from "@/content";
import { SmartLink } from "@/components/ui";

export function Hero() {
  return (
    <section aria-labelledby="hero-name">
      <div className="grid items-center gap-8 sm:grid-cols-[220px_1fr] sm:gap-10">
        <div className="halftone relative mx-auto aspect-square w-[200px] overflow-hidden sm:w-[220px]">
          <Image
            src={hero.portrait.src}
            alt={hero.portrait.alt}
            fill
            priority
            sizes="220px"
            className="origin-[50%_25%] scale-[1.3] object-cover object-[50%_20%]"
          />
        </div>
        <div>
          <h1 id="hero-name" className="font-pixel text-[38px] leading-none tracking-tight md:text-[44px]">
            {site.name}
          </h1>
          <p className="t-cap mt-3 text-accent">{site.role}</p>
          {hero.bio.map((p) => (
            <p key={p} className="mt-4 text-[14px] leading-[1.75] text-fg-2">
              {p}
            </p>
          ))}
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[12px] text-mute transition-colors hover:text-fg"
                >
                  {s.label.toLowerCase()} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ul aria-label="Recognition" className="mt-12 grid grid-cols-1 border-y border-line sm:grid-cols-3">
        {badges.map((b) => (
          <li key={b.title} className="border-line not-last:border-b sm:not-last:border-r sm:not-last:border-b-0">
            <SmartLink href={b.href} className="group flex items-center gap-3 px-1 py-4 sm:px-4 sm:first:pl-0">
              <span
                aria-hidden
                className="grid size-7 place-items-center rounded-[6px] border border-line-2 font-pixel text-[11px] text-fg-2"
              >
                {b.title.slice(0, 2)}
              </span>
              <span>
                <span className="block text-[13px] font-medium text-fg group-hover:text-accent">{b.title}</span>
                <span className="t-cap block text-mute">{b.sub}</span>
              </span>
            </SmartLink>
          </li>
        ))}
      </ul>

      <ul aria-label="At a glance" className="grid grid-cols-3 border-b border-line">
        {stats.map((s) => (
          <li key={s.label} className="border-line not-last:border-r">
            <SmartLink href={s.href} className="group block px-1 py-5 sm:px-4 sm:first:pl-0">
              <span className="block font-pixel text-[22px] leading-none text-fg">
                {s.value}
                <span aria-hidden className="ml-1 align-top text-[11px] text-mute group-hover:text-accent">
                  ↗
                </span>
              </span>
              <span className="t-cap mt-2 block text-mute">{s.label}</span>
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
