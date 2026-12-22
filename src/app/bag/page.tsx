import type { Metadata } from "next";

import { BagView } from "@/components/bag/bag-view";
import { Header } from "@/components/home/header";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = { title: "Shopping Bag", description: "Review the pieces in your bag.", robots: { index: false } };

export default function BagPage() {
  return (
    <main className="min-h-screen bg-[#f3ede3] text-[#171713]">
      <Header />
      <section className="px-5 pb-20 pt-[120px] sm:px-8 lg:px-12 lg:pt-[140px]">
        <div className="mx-auto max-w-[1200px]">
          <h1 className="font-serif text-[clamp(2.8rem,6vw,4.75rem)] leading-[1.02]">Your bag</h1>
          <BagView />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
