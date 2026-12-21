import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PuzzleTracker } from "@/components/elphino/puzzle/puzzle-tracker";
import { Header } from "@/components/home/header";
import { SiteFooter } from "@/components/site/site-footer";
import { puzzleThemes } from "@/data/puzzle-themes";
import { DEFAULT_RULES, fullSetPrice } from "@/lib/puzzle/rules";

export const metadata: Metadata = {
  title: "The Puzzle Collection | Elphino",
  description: "Every Elphino theme has 8 puzzle pieces. Scan the QR code on your tag to unlock one, collect all 8 and earn gift hampers, free pieces and next-theme discounts.",
};

type PageProps = { searchParams: Promise<{ theme?: string; scan?: string }> };

const steps = [
  ["Buy a theme piece", "Every Zen Samurai, Cosmic Journey, GeoCraft and Botanica tee is one of 8 pieces in its theme's puzzle."],
  ["Scan the tag", "Each tag carries a unique QR code. Scan it and one of the 8 pieces is revealed at random, at the moment you scan."],
  ["Choose at six", "Once you hold 6 different pieces, the luck is over: pick the exact pieces you're missing."],
  ["Finish the picture", "Your 8th piece is free at 7. Complete the theme for a gift hamper, a next-theme discount and the weekly Fashion Journey."],
];

export default async function PuzzlePage({ searchParams }: PageProps) {
  const { theme, scan } = await searchParams;
  const r = DEFAULT_RULES;
  return (
    <main className="min-h-screen bg-[#070808] text-white">
      <Header active="Elphino" />

      <section className="relative overflow-hidden px-5 pb-16 pt-[120px] sm:px-8 lg:px-12 lg:pt-[150px]">
        <div className="mx-auto grid max-w-[1500px] items-end gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-balance font-serif text-[clamp(3.2rem,7.5vw,6rem)] leading-[0.98]">The Puzzle Collection</h1>
            <p className="mt-6 max-w-[56ch] text-base leading-7 text-white/75">Every Elphino theme is a picture in 8 pieces. Each tee you buy hides one of them behind the QR code on its tag. Collect the set, finish the picture and unlock rewards along the way.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="inline-flex min-h-12 items-center gap-3 bg-[#e9b85f] px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-black hover:bg-[#f3cb7f]" href="#try">Try it now <ArrowRight aria-hidden="true" className="size-4" /></Link>
              <Link className="inline-flex min-h-12 items-center border border-white/30 px-6 text-[11px] font-semibold uppercase tracking-[0.18em] hover:border-white" href="#full-set">Buy the full set</Link>
            </div>
          </div>
          <div className="grid grid-cols-4 grid-rows-2 gap-1 bg-black p-1" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <span className={`aspect-square bg-cover ${[1, 4, 6].includes(i) ? "opacity-20 grayscale" : ""}`} key={i} style={{ backgroundImage: `url(${puzzleThemes[0].art})`, backgroundSize: "400% 200%", backgroundPosition: `${((i % 4) / 3) * 100}% ${Math.floor(i / 4) * 100}%` }} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 px-5 py-14 sm:px-8 lg:px-12">
        <ol className="mx-auto grid max-w-[1500px] gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, copy], i) => (
            <li key={title}>
              <span className="font-serif text-4xl text-[#e9b85f]">{i + 1}</span>
              <h2 className="mt-3 text-sm font-semibold uppercase tracking-[0.16em]">{title}</h2>
              <p className="mt-2 max-w-[40ch] text-sm leading-6 text-white/65">{copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12" id="try">
        <div className="mx-auto max-w-[1500px]">
          <h2 className="font-serif text-4xl sm:text-5xl">Try it</h2>
          <p className="mt-3 max-w-[60ch] text-sm leading-6 text-white/65">Pick a theme and scan. Watch the picture fill in and the rewards unlock.</p>
          <div className="mt-8"><PuzzleTracker autoScan={scan === "1"} initialTheme={theme} themes={puzzleThemes} /></div>
        </div>
      </section>

      <section className="scroll-mt-24 bg-[#f3ede3] px-5 py-16 text-[#171713] sm:px-8 lg:px-12" id="full-set">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col justify-between gap-4 border-b border-black/15 pb-8 md:flex-row md:items-end">
            <h2 className="font-serif text-4xl sm:text-5xl">Buy the full set</h2>
            <p className="max-w-md text-sm leading-6 text-black/70">Skip the hunt. Buy all 8 pieces of a theme in one order for {r.fullSetDiscountPercent}% off the set, and get {r.nextThemeDiscountPercent}% off all 8 pieces of your next theme.</p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {puzzleThemes.map((t) => {
              const price = fullSetPrice(t.pieces.map((p) => p.price));
              return (
                <article className="bg-white" key={t.slug}>
                  <div className="relative aspect-[4/3]"><Image alt={`${t.name} theme artwork`} className="object-cover" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" src={t.art} /></div>
                  <div className="p-5">
                    <h3 className="font-serif text-2xl">{t.name}</h3>
                    <p className="mt-1 text-sm text-black/60">{t.tagline}</p>
                    <p className="mt-4 flex items-baseline gap-3 tabular-nums"><span className="text-2xl font-semibold">${price.total.toFixed(2)}</span><span className="text-sm text-black/50 line-through">${price.subtotal.toFixed(2)}</span></p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#8a5a1f]">8 pieces · save ${price.saved.toFixed(2)}</p>
                    <Link className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 bg-[#171713] px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-black" href={t.href}>Shop {t.name} <ArrowRight aria-hidden="true" className="size-4" /></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl">The weekly Fashion Journey</h2>
            <p className="mt-4 max-w-[58ch] text-base leading-7 text-white/75">Complete a theme and share your 8 pieces, plus the places and memories behind them. Each week we feature selected journeys on our site and social channels. Featuring is optional, and we only publish with your consent.</p>
            <Link className="mt-6 inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e9b85f] underline underline-offset-4" href="/contact">Submit your journey <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Fair play</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/70">
              <li>Every piece is sold at its full value as clothing. The puzzle is a bonus, and no purchase is needed to see the rules.</li>
              <li>Each QR code works once and links to the account that scans it. Codes can&apos;t be transferred or resold.</li>
              <li>Repeat pieces earn ${r.duplicateCreditUsd} store credit toward your next Elphino order.</li>
              <li>Returned items remove their piece and any reward it unlocked. Unclaimed rewards expire 12 months after they&apos;re issued.</li>
              <li>Buying pieces 5, 6 and 7 in one order adds {r.finishingBundleBonusPercent}% to your next-theme discount. See our <Link className="text-white underline underline-offset-4" href="/terms">terms</Link>.</li>
            </ul>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
