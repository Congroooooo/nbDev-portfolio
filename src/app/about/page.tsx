import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  aboutPage,
  awards,
  certificates,
  education,
  events,
  experience,
  site,
  skillGroups,
  visibleRecommendations,
} from "@/content";
import { Chip, PageHead, Section, SectionHeader } from "@/components/ui";
import { EducationRows, RecommendationCards } from "@/components/home/Lists";
import { CertificateCards } from "@/components/home/CertificateCards";

export const metadata: Metadata = { title: "About · Nicko Balmes" };

export default function AboutPage() {
  const recs = visibleRecommendations();
  let n = 0;
  const next = () => ++n;

  return (
    <>
      <PageHead title={aboutPage.title} intro={aboutPage.summary} meta={aboutPage.meta} />
      <ul className="-mt-6 flex flex-wrap gap-2">
        {aboutPage.interests.map((s) => (
          <li key={s}>
            <Chip>{s}</Chip>
          </li>
        ))}
      </ul>
      <a
        href={site.cv}
        download
        className="t-cap mt-8 inline-block rounded-full bg-fg px-4 py-2 text-bg transition-opacity hover:opacity-85"
      >
        {aboutPage.cvLabel} ↓
      </a>

      <Section id="experience">
        <SectionHeader n={next()} title="experience" />
        <ol className="border-t border-line">
          {experience.map((e) => (
            <li key={`${e.company}-${e.role}`} className="border-b border-line py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-[15px] font-semibold">{e.role}</h3>
                <p className="t-mono text-[12px] text-mute">{e.dates}</p>
              </div>
              <p className="mt-1 text-[13px] text-fg-2">
                {e.company} · {e.location}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[13px] leading-[1.7] text-fg-2 marker:text-mute">
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="education">
        <SectionHeader n={next()} title="education" />
        <EducationRows items={education} />
      </Section>

      <Section id="skills">
        <SectionHeader n={next()} title="stack" />
        <div className="space-y-6">
          {skillGroups.map((g) => (
            <div key={g.title}>
              <h3 className="t-cap mb-3 text-mute">{g.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s}>
                    <Chip>{s}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="recognition">
        <SectionHeader n={next()} title="recognition" />
        <ul className="grid gap-3 sm:grid-cols-2">
          {awards.map((a) => (
            <li key={a.title} className="rounded-[10px] border border-line bg-surface p-5">
              <p className="font-semibold">{a.title}</p>
              <p className="t-cap mt-1 text-mute">{a.detail}</p>
            </li>
          ))}
        </ul>
        <ol className="mt-8 border-t border-line">
          {events.map((e) => (
            <li key={e.title} className="grid gap-5 border-b border-line py-6 sm:grid-cols-[1fr_180px]">
              <div>
                <p className="t-cap text-mute">
                  {e.date} · <span className="text-accent">{e.badge}</span>
                </p>
                <h3 className="mt-2 text-[15px] font-semibold">{e.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-fg-2">{e.body}</p>
                {e.projectSlug ? (
                  <Link href={`/work/${e.projectSlug}`} className="t-cap mt-3 inline-block text-mute hover:text-fg">
                    View project →
                  </Link>
                ) : null}
              </div>
              {e.image ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-line bg-surface">
                  <Image src={e.image.src} alt={e.image.alt} fill sizes="180px" className="object-cover" />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </Section>

      {recs.length ? (
        <Section id="recommendations">
          <SectionHeader n={next()} title="recommendations" />
          <RecommendationCards items={recs} />
        </Section>
      ) : null}

      <Section id="certificates">
        <SectionHeader n={next()} title="certificates" />
        <CertificateCards items={certificates} />
      </Section>
    </>
  );
}
