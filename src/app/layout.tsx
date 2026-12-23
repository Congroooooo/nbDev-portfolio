import type { Metadata } from "next";
import { Geist, Geist_Mono, Geist_Pixel } from "next/font/google";
import "./globals.css";
import { site } from "@/content";
import { Sidebar, getSectionLinks } from "@/components/shell/Sidebar";
import { MobileNav } from "@/components/shell/MobileNav";
import { themeScript } from "@/components/shell/theme";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const geistPixel = Geist_Pixel({ variable: "--font-geist-pixel", subsets: ["latin"], weight: "400", adjustFontFallback: false });

export const metadata: Metadata = {
  title: "Nicko Balmes · Junior Software Engineer",
  description:
    "Nicko Balmes — Junior Software Engineer from Mauban, Philippines. Full-stack products, hackathon wins, and AI agents in the loop.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const links = getSectionLinks();
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${geistPixel.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="t-cap fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-accent px-4 py-2 text-bg focus:translate-y-0"
        >
          Skip to content
        </a>
        <MobileNav links={links} />
        <div className="mx-auto flex w-full max-w-[1040px] gap-16 px-5 md:px-10">
          <Sidebar links={links} />
          <div className="min-w-0 flex-1">
            <main id="main" className="mx-auto max-w-[var(--col)] pt-10 pb-24 md:pt-16">
              {children}
            </main>
            <footer className="mx-auto flex max-w-[var(--col)] flex-wrap items-center justify-between gap-3 border-t border-line py-8 text-[12px] text-mute">
              <p>{site.footerLine}</p>
              <ul className="flex gap-4 font-mono">
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-fg">
                      {s.label.toLowerCase()} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
