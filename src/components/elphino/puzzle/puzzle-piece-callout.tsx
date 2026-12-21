import { Puzzle } from "lucide-react";
import Link from "next/link";

import { getPuzzleThemeForProduct } from "@/data/puzzle-themes";
import { DEFAULT_RULES } from "@/lib/puzzle/rules";

export function PuzzlePieceCallout({ productId }: { productId: string }) {
  const match = getPuzzleThemeForProduct(productId);
  if (!match) return null;
  return (
    <section className="px-5 pb-12 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-4 border border-black/15 bg-[#171713] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-4">
          <Puzzle aria-hidden="true" className="mt-1 size-6 shrink-0 text-[#e9b85f]" />
          <span><span className="block font-serif text-2xl">Part of the {match.theme.name} puzzle</span><span className="mt-1 block text-sm leading-6 text-white/70">The QR code on this tag unlocks 1 of 8 {match.theme.name} pieces. Collect all 8, or buy the full set for {DEFAULT_RULES.fullSetDiscountPercent}% off.</span></span>
        </p>
        <Link className="inline-flex min-h-11 shrink-0 items-center justify-center border border-[#e9b85f] px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e9b85f] hover:bg-[#e9b85f] hover:text-black" href={`/elphino/puzzle?theme=${match.theme.slug}#try`}>How the puzzle works</Link>
      </div>
    </section>
  );
}
