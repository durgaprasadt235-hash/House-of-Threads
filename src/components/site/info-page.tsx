import Link from "next/link";

import { Header } from "@/components/home/header";
import { SiteFooter } from "@/components/site/site-footer";

export type InfoSection = { heading: string; body: React.ReactNode };

export function InfoPage({ title, intro, updated, sections }: { title: string; intro: string; updated?: string; sections: InfoSection[] }) {
  return (
    <main className="min-h-screen bg-[#f3ede3] text-[#171713]">
      <Header />
      <article className="px-5 pb-20 pt-[120px] sm:px-8 lg:pt-[150px]">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-balance font-serif text-[clamp(2.8rem,6vw,4.75rem)] leading-[1.02]">{title}</h1>
          <p className="mt-5 max-w-[62ch] text-base leading-7 text-black/70">{intro}</p>
          {updated ? <p className="mt-4 text-xs uppercase tracking-[0.16em] text-black/55">Last updated {updated}</p> : null}
          <div className="mt-12 divide-y divide-black/12 border-y border-black/12">
            {sections.map((section) => (
              <section className="py-8" key={section.heading}>
                <h2 className="font-serif text-2xl leading-tight sm:text-[1.75rem]">{section.heading}</h2>
                <div className="info-copy mt-3 max-w-[68ch] space-y-3 text-[15px] leading-7 text-black/75">{section.body}</div>
              </section>
            ))}
          </div>
          <p className="mt-10 text-sm text-black/65">Still need help? <Link className="font-medium text-black underline decoration-[#a66d27] underline-offset-4 hover:text-[#8a5a1f]" href="/contact">Contact us</Link>.</p>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
