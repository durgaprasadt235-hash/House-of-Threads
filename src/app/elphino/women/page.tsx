import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Header } from "@/components/home/header";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = {
  title: "Elphino Women",
  description: "Elphino for women: graphic tees, embroidered tees, polos and hoodies with Elphino's original artwork, cut for her.",
  openGraph: { images: ["/images/elphino/women/hero.webp"] },
};

const categories = [
  { name: "Graphic Tees", copy: "Bold artwork from the Cosmic Journey, Zen Samurai and GeoCraft themes.", image: "/images/elphino/women/graphic-tees.webp", href: "/elphino/designer-themes/cosmic-journey" },
  { name: "Embroidered Tees", copy: "Botanica's gold-thread botanicals on soft ivory cotton.", image: "/images/elphino/women/embroidered-tees.webp", href: "/elphino/designer-themes/botanica" },
  { name: "Polos", copy: "Thread-work polos for sharp, easy days.", image: "/images/elphino/women/polos.webp", href: "/elphino/collections?category=Polos#shop" },
  { name: "Hoodies", copy: "Heavyweight comfort in relaxed shapes.", image: "/images/elphino/women/hoodies.webp", href: "/elphino/collections?category=Hoodies#shop" },
];

export default function ElphinoWomenPage() {
  return (
    <main className="min-h-screen bg-[#f3ede3] text-[#171713]">
      <Header active="Elphino" />
      <section className="relative min-h-[88svh] overflow-hidden bg-[#1b1714] text-white">
        <Image alt="Two women wearing an Elphino Cosmic Journey tee and a rust Elphino hoodie" className="object-cover object-[70%_center]" fill priority sizes="100vw" src="/images/elphino/women/hero.webp" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
        <div className="relative mx-auto flex min-h-[88svh] max-w-[1500px] flex-col justify-end px-5 pb-16 pt-[120px] sm:px-8 lg:px-12 lg:pb-24">
          <h1 className="max-w-[12ch] text-balance font-serif text-[clamp(3.4rem,8vw,6rem)] leading-[0.96]">Elphino Women</h1>
          <p className="mt-5 max-w-[46ch] text-base leading-7 text-white/85">Creative. Expressive. Fearless. Elphino&apos;s original artwork, cut for her.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="inline-flex min-h-12 items-center gap-3 bg-[#e9b85f] px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-black hover:bg-[#f3cb7f]" href="#shop-women">Shop women <ArrowRight aria-hidden="true" className="size-4" /></Link>
            <Link className="inline-flex min-h-12 items-center border border-white/40 px-6 text-[11px] font-semibold uppercase tracking-[0.18em] hover:border-white" href="/elphino/puzzle">The Puzzle Collection</Link>
          </div>
        </div>
      </section>

      <section className="scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12" id="shop-women">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col justify-between gap-4 border-b border-black/15 pb-8 md:flex-row md:items-end">
            <h2 className="font-serif text-4xl sm:text-5xl">Shop by category</h2>
            <p className="max-w-md text-sm leading-6 text-black/65">Every design in sizes S to XXL. Check the <Link className="font-medium text-black underline decoration-[#a66d27] underline-offset-4" href="/size-guide">size guide</Link> for your fit.</p>
          </div>
          <div className="mt-9 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <Link className="group block" href={c.href} key={c.name}>
                <div className="relative aspect-[3/4] overflow-hidden bg-[#e7dfd3]"><Image alt={`Elphino women's ${c.name.toLowerCase()}`} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" src={c.image} /></div>
                <h3 className="mt-4 font-serif text-2xl">{c.name}</h3>
                <p className="mt-1 text-sm leading-6 text-black/65">{c.copy}</p>
                <span className="mt-3 inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7d5219]">Shop now <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#171713] px-5 py-16 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl">Collect the picture</h2>
            <p className="mt-3 max-w-[56ch] text-sm leading-6 text-white/70">Every theme tee hides 1 of 8 puzzle pieces behind the QR code on its tag. Finish a theme for a gift hamper, a free final piece and 20% off your next theme.</p>
          </div>
          <Link className="inline-flex min-h-12 shrink-0 items-center gap-3 border border-[#e9b85f] px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e9b85f] hover:bg-[#e9b85f] hover:text-black" href="/elphino/puzzle">How it works <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
