import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Header } from "@/components/home/header";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = {
  title: "The Walker Company Collections",
  description: "Clean, classic essentials from The Walker Company: shirts, polo t-shirts, t-shirts, trousers, pants and blazers. First edition launching soon.",
};

const categories = [
  { slug: "shirts", name: "Shirts", copy: "Crisp, plain shirts for work and weekend.", image: "/images/walker/categories/shirts.webp" },
  { slug: "polos", name: "Polo T-Shirts", copy: "Smart essentials. Effortless style.", image: "/images/walker/categories/polos.webp" },
  { slug: "trousers", name: "Trousers & Pants", copy: "Tailored comfort for every day.", image: "/images/walker/categories/trousers.webp" },
  { slug: "jackets", name: "Blazers & Jackets", copy: "Layer up. Look sharp.", image: "/images/walker/categories/jackets.webp" },
  { slug: "accessories", name: "Accessories", copy: "The finishing touches.", image: "/images/walker/categories/accessories.webp" },
] as const;

export default async function WalkerCollectionsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const selected = categories.find((item) => item.slug === category);
  return (
    <main className="min-h-screen bg-[#f2eee6] text-[#171612]">
      <Header active="The Walker Company" />
      <section className="px-5 pb-16 pt-[110px] sm:px-8 lg:px-10 lg:pt-[130px]">
        <div className="mx-auto max-w-[1540px]">
          <Link className="inline-flex min-h-11 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.17em]" href="/walker"><ArrowLeft className="size-4" /> The Walker Company</Link>
          <div className="mt-5 flex flex-col justify-between gap-5 border-b border-black/15 pb-8 md:flex-row md:items-end">
            <h1 className="font-serif text-[clamp(3rem,7vw,6rem)] leading-none">{selected ? selected.name : "Collections"}</h1>
            <p className="max-w-md text-sm leading-6 text-stone-600">Plain, well-cut formals and essentials. Our first edition of {selected ? selected.name.toLowerCase() : "shirts, polos, trousers and blazers"} is launching soon. In the meantime, explore <Link className="font-medium text-black underline decoration-[#9a6623] underline-offset-4" href="/elphino/collections">Elphino</Link>.</p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((item) => (
              <Link aria-current={item.slug === selected?.slug ? "page" : undefined} className={`group overflow-hidden bg-white outline-offset-4 ${item.slug === selected?.slug ? "outline outline-2 outline-[#9a6623]" : ""}`} href={`/walker/collections?category=${item.slug}`} key={item.slug}>
                <div className="relative aspect-[4/3] overflow-hidden"><Image alt={`${item.name} by The Walker Company`} className="object-cover transition duration-700 group-hover:scale-[1.035]" fill sizes="(min-width:1024px) 20vw, (min-width:640px) 50vw, 100vw" src={item.image} /></div>
                <div className="p-5">
                  <h2 className="font-serif text-2xl">{item.name}</h2>
                  <p className="mt-2 min-h-10 text-sm text-stone-600">{item.copy}</p>
                  <p className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7d5219]">Launching soon <ArrowRight className="size-3.5" /></p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
