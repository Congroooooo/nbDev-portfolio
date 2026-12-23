import {
  certificates,
  education,
  experience,
  featuredProjects,
  sections,
  stackPreview,
  visibleRecommendations,
  wins,
} from "@/content";
import { Section, SectionHeader } from "@/components/ui";
import { Hero } from "@/components/home/Hero";
import { Featured } from "@/components/home/Featured";
import { WorkStack } from "@/components/home/WorkStack";
import { EducationRows, ExperienceRows, RecommendationCards, StackChips, WinRows } from "@/components/home/Lists";
import { CertificateCards } from "@/components/home/CertificateCards";
import { GithubGraph } from "@/components/home/GithubGraph";
import { getContributions } from "@/lib/github";

export const revalidate = 86400;

export default async function Home() {
  const recs = visibleRecommendations();
  const contributions = await getContributions("Congroooooo");

  // Numbering follows what actually renders, so hidden sections leave no gaps.
  let n = 0;
  const next = () => ++n;

  return (
    <>
      <Hero />
      <Featured />

      <Section id="work" className="mt-20">
        <SectionHeader n={next()} {...sections.work} />
        <WorkStack projects={featuredProjects()} />
      </Section>

      <Section id="experience">
        <SectionHeader n={next()} {...sections.experience} />
        <ExperienceRows items={experience} />
        <div className="mt-8">
          <p className="t-cap mb-3 text-mute">Education</p>
          <EducationRows items={education} />
        </div>
        <div id="stack" className="mt-10 scroll-mt-20">
          <div className="mb-3 flex items-baseline justify-between">
            <h3 className="t-cap text-mute">{stackPreview.title}</h3>
            <a href={stackPreview.href} className="t-cap text-mute hover:text-fg">
              {stackPreview.all}
            </a>
          </div>
          <StackChips items={stackPreview.items} more={stackPreview.href} />
        </div>
      </Section>

      <Section id="hackathons">
        <SectionHeader n={next()} {...sections.hackathons} />
        <WinRows items={wins} />
      </Section>

      <Section id="certificates">
        <SectionHeader n={next()} {...sections.certificates} />
        <CertificateCards items={certificates} limit={3} />
      </Section>

      {recs.length ? (
        <Section id="recommendations">
          <SectionHeader n={next()} {...sections.recommendations} />
          <RecommendationCards items={recs.slice(0, 3)} />
        </Section>
      ) : null}

      {contributions ? (
        <Section id="github">
          <SectionHeader n={next()} {...sections.github} />
          <GithubGraph data={contributions} />
        </Section>
      ) : null}
    </>
  );
}
