import Image from "next/image";
import Link from "next/link";

import { FeatureStrip } from "@/components/home/feature-strip";
import { Header } from "@/components/home/header";
import { Hero } from "@/components/home/hero";
import { SectionIntro } from "@/components/home/section-intro";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080909] text-[#f7f2e9]">
      <Header />
      <Hero />
      <FeatureStrip />
      <SectionIntro />
      <Link
        className="fixed bottom-5 left-5 z-40 inline-flex min-h-12 items-center gap-3 rounded-full border border-white/15 bg-[#141516]/92 py-1.5 pl-1.5 pr-5 shadow-[0_20px_45px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5"
        href="/try-on"
      >
        <span className="relative size-9 overflow-hidden rounded-full">
          <Image alt="" className="object-cover object-top" fill quality={90} sizes="36px" src="/images/home/elphino-hero.png" />
        </span>
        <span>
          <span className="block text-[13px] font-semibold leading-tight text-[#fffdfa]">Try on</span>
          <span className="block text-[11px] leading-tight text-white/55">AI fitting room</span>
        </span>
      </Link>
    </main>
  );
}
