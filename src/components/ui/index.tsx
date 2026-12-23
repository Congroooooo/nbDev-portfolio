import Link from "next/link";
import { cn } from "@/lib/cn";

const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Link that opens external URLs in a new tab and routes internal ones through next/link. */
export function SmartLink({
  href,
  className,
  children,
  ...rest
}: { href: string; className?: string; children: React.ReactNode } & Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
>) {
  if (isExternal(href) || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        className={className}
        {...(isExternal(href) ? { target: "_blank", rel: "noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

/** "01 — work" heading with an "ALL X →" link on the right. */
export function SectionHeader({
  n,
  title,
  all,
  href,
  as: Tag = "h2",
}: {
  n?: number;
  title: string;
  all?: string;
  href?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <Tag className="font-mono text-[14px] text-mute">
        {n !== undefined ? (
          <span className="text-fg-2">
            {String(n).padStart(2, "0")} <span aria-hidden>—</span>{" "}
          </span>
        ) : null}
        {title}
      </Tag>
      {all && href ? (
        <SmartLink href={href} className="t-cap shrink-0 text-mute transition-colors hover:text-fg">
          {all}
        </SmartLink>
      ) : null}
    </div>
  );
}

export function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("mt-24 scroll-mt-20 first:mt-0", className)}>
      {children}
    </section>
  );
}

export function Chip({ children, dashed, className }: { children: React.ReactNode; dashed?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "t-mono inline-flex items-center rounded-[4px] border px-2.5 py-1 text-[12px] text-fg-2",
        dashed ? "border-dashed border-line-2" : "border-line-2",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Page title block for subpages. */
export function PageHead({ title, intro, meta }: { title: string; intro?: string; meta?: string }) {
  return (
    <header className="mb-16">
      <h1 className="font-pixel text-[40px] leading-[1.05] tracking-tight md:text-[48px]">{title}</h1>
      {intro ? <p className="mt-5 max-w-[56ch] text-fg-2">{intro}</p> : null}
      {meta ? <p className="t-cap mt-5 text-mute">{meta}</p> : null}
    </header>
  );
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-[10px] border border-line bg-surface p-5 transition-colors", className)}>{children}</div>
  );
}
