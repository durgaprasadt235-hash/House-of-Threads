import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { BrandLogo } from "@/components/home/brand-logo";

type BrandPanelProps = { brand: "elphino" | "walker"; statement: string; cta: string };

export function BrandPanel({ brand, statement, cta }: BrandPanelProps) {
  const href = brand === "elphino" ? "/elphino/collections" : "/walker";

  return (
    <article className="brand-copy flex h-full min-w-0 flex-1 flex-col items-center px-2 text-center sm:px-4" data-brand-copy={brand}>
      <div className="flex h-[18vw] max-h-[92px] lg:h-[104px] lg:max-h-[104px] w-full items-center justify-center">
        <BrandLogo brand={brand} compact />
      </div>
      <p className="mb-3 mt-1 flex min-h-0 w-full items-start justify-center text-center text-[11px] leading-snug tracking-wide text-white/78 sm:min-h-0 sm:text-sm">{statement}</p>
      <Link className="brand-cta group mt-auto inline-flex min-h-11 w-full max-w-[170px] items-center justify-between gap-2 border border-[#d5a25d]/85 px-4 py-1.5 text-left leading-snug text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e5b979] transition-colors duration-300 hover:bg-[#d5a25d] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d5a25d] sm:max-w-none sm:gap-4 sm:px-6 sm:text-[11px] lg:min-w-56" href={href}>
        <span>{cta}</span><ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
