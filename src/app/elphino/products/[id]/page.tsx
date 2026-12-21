import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductExperience } from "@/components/elphino/products/product-experience";
import { Header } from "@/components/home/header";
import { PuzzlePieceCallout } from "@/components/elphino/puzzle/puzzle-piece-callout";
import { SiteFooter } from "@/components/site/site-footer";
import { getActiveElphinoProductIds, getElphinoProductById } from "@/services/catalog";

export async function generateStaticParams() {
  const ids = await getActiveElphinoProductIds();
  return ids.map((id) => ({ id }));
}

type ProductPageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getElphinoProductById(id);
  return product ? { title: product.name, description: `${product.name}: ${product.designConcept ?? "Elphino original artwork"} on premium cotton, $${product.price}. Sizes ${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}, with free virtual try-on.`, openGraph: { images: [product.image] } } : { title: "Elphino Product" };
}

export default async function ElphinoProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getElphinoProductById(id);
  if (!product) notFound();

  return <main className="min-h-screen bg-[#f1eadf] text-[#151515]"><Header active="Elphino" /><ProductExperience product={product} /><PuzzlePieceCallout productId={product.id} /><SiteFooter /></main>;
}
