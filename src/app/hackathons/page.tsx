import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { hackathons, hackathonsPage } from "@/content";
import { PageHead } from "@/components/ui";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Hackathons · Nicko Balmes" };

const tierCls = {
  champion: "bg-fg text-bg",
  podium: "bg-fg text-bg",
  top10: "border border-line-2 text-fg",
  participant: "border border-line text-mute",
} as const;

export default function HackathonsPage() {
  return (
    <>
      <PageHead title={hackathonsPage.title} intro={hackathonsPage.intro} meta={hackathonsPage.summary} />
      <ol className="border-t border-line">
        {hackathons.map((h) => (
          <li key={h.id} id={h.id} className="scroll-mt-20 border-b border-line py-8">
            <div className="grid gap-5 sm:grid-cols-[1fr_200px]">
              <div>
                <p className="t-cap text-mute">{h.date}</p>
                <h2 className="mt-2 text-[17px] font-semibold">{h.name}</h2>
                <p className={cn("t-cap mt-3 inline-block rounded-full px-2.5 py-1", tierCls[h.tier])} data-tier={h.tier}>
                  {h.placement}
                </p>
                <p className="mt-4 text-[14px] leading-[1.75] text-fg-2">{h.story}</p>
                {h.projectSlug ? (
                  <Link href={`/work/${h.projectSlug}`} className="t-cap mt-4 inline-block text-mute hover:text-fg">
                    View project →
                  </Link>
                ) : null}
              </div>
              {h.image ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-line bg-surface">
                  <Image src={h.image.src} alt={h.image.alt} fill sizes="200px" className="object-cover" />
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <Link href="/about#certificates" className="t-cap mt-10 inline-block text-mute hover:text-fg">
        {hackathonsPage.certificatesLink}
      </Link>
    </>
  );
}
