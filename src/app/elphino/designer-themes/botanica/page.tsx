import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { BotanicaProductCard } from "@/components/elphino/collections/botanica-product-card";
import { Header } from "@/components/home/header";
import { SiteFooter } from "@/components/site/site-footer";
import { elphinoProducts } from "@/data/elphino-products";

export const metadata: Metadata = {
  title: "Botanica Collection | Elphino",
  description: "Elphino Botanica: a tropical leaf round neck, a pine forest button-up shirt and a tropical leaf hoodie, each in five colorways with artwork tuned to every shade.",
};

const sections = [
  { category: "Round Necks", title: "Round Neck", anchor: "round-neck" },
  { category: "Shirts", title: "Shirts", anchor: "shirts" },
  { category: "Hoodies", title: "Hoodies", anchor: "hoodies" },
] as const;

const botanicaProducts = elphinoProducts.filter((product) => product.collection === "botanica");

export default function BotanicaCollectionPage() {
  return (
    <main className="min-h-screen bg-[#f3ede3] text-[#171713]">
      <Header active="Elphino" />
      <section className="px-5 pb-16 pt-[110px] sm:px-8 lg:px-12 lg:pb-24 lg:pt-[130px]">
        <div className="mx-auto max-w-[1500px]">
          <Link className="inline-flex min-h-11 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.17em]" href="/elphino/designer-themes">
            <ArrowLeft className="size-4" /> Designer collections
          </Link>

          <div className="mt-5 flex flex-col justify-between gap-5 border-b border-black/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a66d27]">Leaf · forest · canopy</p>
              <h1 className="mt-2 font-serif text-[clamp(3.7rem,8vw,7rem)] leading-none">Botanica</h1>
              <p className="mt-3 text-sm uppercase tracking-[0.18em] text-black/50">Round neck · shirt · hoodie · five colorways each</p>
            </div>
            <p className="max-w-md text-sm leading-6 text-black/65">Inspired by nature, made for pure comfort. Pick a color on any piece and the artwork changes with it, deep green on light cotton and soft ivory on dark. Open a piece to see the front, back, fabric and construction details.</p>
          </div>

          <nav aria-label="Botanica categories" className="mt-6 flex flex-wrap gap-2">
            {sections.map((section) => (
              <a className="inline-flex min-h-11 items-center border border-black/20 px-4 text-[10px] font-semibold uppercase tracking-[0.16em] hover:border-black" href={`#${section.anchor}`} key={section.anchor}>{section.title}</a>
            ))}
          </nav>

          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => {
            const items = botanicaProducts.filter((product) => product.category === section.category);
            if (items.length === 0) return null;
            return (
              <section aria-labelledby={`${section.anchor}-title`} className="min-w-0 scroll-mt-28" id={section.anchor} key={section.anchor}>
                <div className="flex items-baseline justify-between gap-4 border-b border-black/15 pb-3">
                  <h2 className="font-serif text-3xl" id={`${section.anchor}-title`}>{section.title}</h2>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-black/50">{items.length} {items.length === 1 ? "design" : "designs"}</p>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-y-10">
                  {items.map((product, index) => (
                    <BotanicaProductCard key={product.id} priority={index === 0 && section.anchor === "round-neck"} product={{ id: product.id, name: product.name, price: product.price, colors: product.colors, colorImages: product.colorImages ?? {}, colorBackImages: product.colorBackImages ?? {}, image: product.image, backImage: product.backImage, galleryCount: 2 + (product.detailImages?.length ?? 0) }} />
                  ))}
                </div>
              </section>
            );
          })}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
