import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { BotanicaBrowser } from "@/components/elphino/collections/botanica-browser";
import { Header } from "@/components/home/header";
import { SiteFooter } from "@/components/site/site-footer";
import { elphinoProducts } from "@/data/elphino-products";

export const metadata: Metadata = {
  title: "Botanica Collection | Elphino",
  description: "Elphino Botanica: Tropical Leaf, Pine Forest and Tree Rings designs as round necks, button-up shirts and hoodies, $25 each, with artwork tuned to every color.",
};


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
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a66d27]">Leaf · forest · rings</p>
              <h1 className="mt-2 font-serif text-[clamp(3.7rem,8vw,7rem)] leading-none">Botanica</h1>
              <p className="mt-3 text-sm uppercase tracking-[0.18em] text-black/50">Tropical Leaf · Pine Forest · Tree Rings</p>
            </div>
            <p className="max-w-md text-sm leading-6 text-black/65">Inspired by nature, made for pure comfort. Pick a color on any piece and the artwork changes with it, dark on light cotton and soft ivory on dark. Open a piece to see the front, back, fabric and construction details.</p>
          </div>

          <BotanicaBrowser items={botanicaProducts.map((product) => ({ id: product.id, name: product.name, price: product.price, colors: product.colors, colorImages: product.colorImages ?? {}, colorBackImages: product.colorBackImages ?? {}, image: product.image, backImage: product.backImage, galleryCount: 2 + (product.detailImages?.length ?? 0), theme: product.designConcept?.replace("Botanica · ", "") ?? "", category: product.category, categoryLabel: product.category === "Round Necks" ? "Round Neck" : product.category === "Shirts" ? "Shirt" : "Hoodie" }))} />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
