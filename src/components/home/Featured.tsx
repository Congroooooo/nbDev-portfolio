import Image from "next/image";
import Link from "next/link";
import { featured } from "@/content";

export function Featured() {
  return (
    <Link
      href={featured.href}
      className="group mt-16 grid grid-cols-[96px_1fr] items-center gap-5 rounded-[10px] p-1 transition-colors sm:grid-cols-[112px_1fr]"
    >
      <span className="relative block aspect-square overflow-hidden rounded-[8px] border border-line bg-surface">
        <Image
          src={featured.image.src}
          alt=""
          fill
          sizes="112px"
          className="object-cover grayscale transition duration-500 group-hover:grayscale-0"
        />
      </span>
      <span>
        <span className="flex items-center gap-2">
          <span className="t-cap rounded-full bg-fg px-2 py-0.5 text-bg">{featured.tag}</span>
          <span className="t-cap text-mute">{featured.kind}</span>
        </span>
        <span className="mt-2 block text-[16px] font-semibold text-fg group-hover:text-accent">{featured.title}</span>
        <span className="mt-1 block text-[13px] leading-[1.6] text-fg-2">{featured.body}</span>
        <span className="t-cap mt-2 block text-mute">{featured.cta}</span>
      </span>
    </Link>
  );
}
