import Link from "next/link";
import { sidebar, site, visibleRecommendations } from "@/content";
import { SmartLink } from "@/components/ui";
import { ThemeToggle } from "./ThemeToggle";

const linkCls = "font-mono text-[13px] text-mute transition-colors hover:text-fg";

/** Nav groups shared by the desktop sidebar and the mobile drawer. */
type NavLink = { label: string; href: string };

/** Server-only: drops the Recommendations link when production has no real quotes to show. */
export function getSectionLinks(): NavLink[] {
  const hasRecs = visibleRecommendations().length > 0;
  return sidebar.sections.filter((l) => l.href !== "/#recommendations" || hasRecs);
}

export function NavGroups({ links, onNavigate }: { links: NavLink[]; onNavigate?: () => void }) {
  return (
    <>
      <ul className="space-y-2">
        {sidebar.pages.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={linkCls} onClick={onNavigate}>
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <a href={site.cv} download className={linkCls}>
            {sidebar.cvLabel} ↓
          </a>
        </li>
      </ul>
      <hr className="my-5 w-32 border-line" />
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={linkCls} onClick={onNavigate}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export function ContactBlock() {
  return (
    <div>
      <ThemeToggle />
      <p className="mt-6 text-[12px] leading-[1.6] text-mute">{sidebar.contactLine}</p>
      <SmartLink href={`mailto:${site.email}`} className="mt-1 inline-block font-mono text-[13px] text-fg hover:text-accent">
        {site.email}
      </SmartLink>
    </div>
  );
}

export function Sidebar({ links }: { links: NavLink[] }) {
  return (
    <aside
      aria-label="Site"
      className="sticky top-0 hidden h-svh w-[var(--sidebar)] shrink-0 flex-col justify-between py-10 md:flex"
    >
      <nav aria-label="Primary">
        <Link href="/" className="font-pixel text-[15px] text-fg">
          {site.brand}
        </Link>
        <div className="mt-8">
          <NavGroups links={links} />
        </div>
      </nav>
      <ContactBlock />
    </aside>
  );
}
