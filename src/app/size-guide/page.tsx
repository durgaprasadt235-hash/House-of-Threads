import type { Metadata } from "next";

import { Header } from "@/components/home/header";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = { title: "Size Guide", description: "Body measurements for Elphino tees, polos and hoodies from S to XXL." };

const rows = [
  ["S", "35–37", "89–94", "28–30"],
  ["M", "38–40", "97–102", "31–33"],
  ["L", "41–43", "104–109", "34–36"],
  ["XL", "44–46", "112–117", "37–39"],
  ["XXL", "47–49", "119–124", "40–42"],
];

export default function SizeGuidePage() {
  return (
    <main className="min-h-screen bg-[#f3ede3] text-[#171713]">
      <Header />
      <article className="px-5 pb-20 pt-[120px] sm:px-8 lg:pt-[150px]">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-balance font-serif text-[clamp(2.8rem,6vw,4.75rem)] leading-[1.02]">Size Guide</h1>
          <p className="mt-5 max-w-[62ch] text-base leading-7 text-black/70">Elphino tees, polos and hoodies are cut in a regular fit. Measure your body, then choose the size that matches your chest. Between sizes? Size up for a relaxed look.</p>
          <div className="mt-10 overflow-x-auto border border-black/12 bg-white/50">
            <table className="w-full text-left text-[13px] tabular-nums sm:text-sm">
              <caption className="sr-only">Elphino body measurements by size</caption>
              <thead className="bg-[#171713] text-[11px] uppercase tracking-[0.14em] text-white">
                <tr><th className="px-3 py-4 sm:px-5 font-semibold" scope="col">Size</th><th className="px-3 py-4 sm:px-5 font-semibold" scope="col">Chest (in)</th><th className="px-3 py-4 sm:px-5 font-semibold" scope="col">Chest (cm)</th><th className="px-3 py-4 sm:px-5 font-semibold" scope="col">Waist (in)</th></tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {rows.map(([size, inch, cm, waist]) => <tr key={size}><th className="px-3 py-4 sm:px-5 font-semibold" scope="row">{size}</th><td className="px-3 py-4 sm:px-5">{inch}</td><td className="px-3 py-4 sm:px-5">{cm}</td><td className="px-3 py-4 sm:px-5">{waist}</td></tr>)}
              </tbody>
            </table>
          </div>
          <section className="mt-12">
            <h2 className="font-serif text-2xl sm:text-[1.75rem]">How to measure</h2>
            <ul className="mt-4 max-w-[68ch] space-y-3 text-[15px] leading-7 text-black/75">
              <li><strong className="font-semibold text-black">Chest:</strong> measure around the fullest part of your chest, under the arms, keeping the tape level.</li>
              <li><strong className="font-semibold text-black">Waist:</strong> measure around your natural waistline, just above the hip bones.</li>
              <li><strong className="font-semibold text-black">Fit check:</strong> lay a favourite tee flat and compare it with the size you&apos;re choosing.</li>
            </ul>
          </section>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
