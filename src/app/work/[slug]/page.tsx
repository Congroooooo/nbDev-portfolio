import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, hackathons, projects } from "@/content";
import { Chip, PageHead, Section, SectionHeader } from "@/components/ui";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project ? `${project.name} · Nicko Balmes` : "Work · Nicko Balmes" };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(i + 1) % projects.length];
  const hackathon = project.hackathonId ? hackathons.find((h) => h.id === project.hackathonId) : undefined;
  const meta = [project.category, project.year].filter(Boolean).join(" · ");
  const body: { title: string; text: string }[] = [
    { title: "The problem", text: project.problem },
    { title: "What we built", text: project.built },
    ...(project.role ? [{ title: "My part", text: project.role }] : []),
    { title: "Outcome", text: project.outcome },
  ];

  return (
    <article>
      <Link href="/work" className="t-cap text-mute hover:text-fg">
        ← All projects
      </Link>
      <div className="mt-6">
        <PageHead title={project.name} intro={project.summary} meta={meta} />
      </div>
      <div className="-mt-8 mb-12 flex flex-wrap items-center gap-3">
        {project.award ? (
          <span className="t-cap rounded-full bg-fg px-2.5 py-1 text-bg">{project.award}</span>
        ) : null}
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="t-cap rounded-full border border-line-2 px-2.5 py-1 text-fg-2 hover:text-fg"
          >
            Visit live site ↗
          </a>
        ) : null}
      </div>

      {project.image ? (
        <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] border border-line bg-surface">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            priority
            sizes="(min-width: 768px) 680px, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      <dl className="mt-12 border-t border-line">
        {body.map((b) => (
          <div key={b.title} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[140px_1fr] sm:gap-6">
            <dt className="t-cap pt-0.5 text-mute">{b.title}</dt>
            <dd className="text-[14px] leading-[1.75] text-fg-2">{b.text}</dd>
          </div>
        ))}
      </dl>

      <Section className="mt-14">
        <SectionHeader title="features" />
        <ul className="flex flex-wrap gap-2">
          {project.features.map((f) => (
            <li key={f}>
              <Chip>{f}</Chip>
            </li>
          ))}
        </ul>
      </Section>

      {hackathon ? (
        <Section className="mt-14">
          <Link
            href={`/hackathons#${hackathon.id}`}
            className="group block rounded-[10px] border border-line bg-surface p-5 hover:border-line-2"
          >
            <span className="t-cap text-accent">{hackathon.placement}</span>
            <span className="mt-1 block font-semibold group-hover:text-accent">{hackathon.name}</span>
            <span className="t-cap mt-2 block text-mute">See it on the hackathons page →</span>
          </Link>
        </Section>
      ) : null}

      <Link
        href={`/work/${nextProject.slug}`}
        className="group mt-16 flex items-baseline justify-between border-t border-line pt-6"
      >
        <span className="t-cap text-mute">Next project</span>
        <span className="font-pixel text-[22px] group-hover:text-accent">{nextProject.name} →</span>
      </Link>
    </article>
  );
}
