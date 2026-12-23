import Link from "next/link";
import { notFound } from "@/content";

export default function NotFound() {
  return (
    <section className="flex min-h-[60svh] flex-col items-start justify-center gap-5">
      <p className="t-cap text-accent">404</p>
      <h1 className="font-pixel text-[40px] leading-[1.05] md:text-[48px]">{notFound.headline}</h1>
      <p className="text-fg-2">{notFound.body}</p>
      <Link href="/" className="t-cap mt-2 rounded-full bg-fg px-4 py-2 text-bg hover:opacity-85">
        {notFound.button}
      </Link>
    </section>
  );
}
