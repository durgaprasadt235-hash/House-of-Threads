import type { Metadata } from "next";

import { Header } from "@/components/home/header";
import { CollectionsCatalog } from "@/components/elphino/collections/catalog";
import { ElphinoOpeningSlide } from "@/components/elphino/collections/opening-slide";
import { ElphinoScrollExperience } from "@/components/elphino/collections/scroll-experience";
import { SiteFooter } from "@/components/site/site-footer";
import { getElphinoCatalogProducts } from "@/services/catalog";

export const metadata: Metadata = { title: "Elphino Collections", description: "Find expressive Elphino polos, round necks, shirts, hoodies, jeans, and trousers." };

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ElphinoCollectionsPage({ searchParams }: PageProps) {
  const [params, products] = await Promise.all([
    searchParams,
    getElphinoCatalogProducts(),
  ]);
  const initialFilters = Object.fromEntries(["category", "style", "size", "color", "fit", "price", "availability"].flatMap((key) => typeof params[key] === "string" ? [[key, params[key]]] : []));

  return (
    <main className="min-h-screen overflow-x-clip bg-[#070808] text-white">
      <Header active="Elphino" />
      <h1 className="sr-only">Elphino Collections</h1>
      <ElphinoOpeningSlide />
      <ElphinoScrollExperience />
      <div id="shop">
        <CollectionsCatalog initialFilters={initialFilters} products={products} />
      </div>
      <SiteFooter />
    </main>
  );
}
