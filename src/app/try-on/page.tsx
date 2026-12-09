import type { Metadata } from "next";

import { Header } from "@/components/home/header";
import { FittingRoom } from "@/components/try-on/fitting-room";
import { elphinoProducts } from "@/data/elphino-products";

export const metadata: Metadata = {
  title: "AI Virtual Try-On — The Outfit Co.",
  description: "See how Elphino pieces look on you before you buy, in the AI fitting room.",
};

export default function TryOnPage() {
  const products = elphinoProducts
    .filter((product) => product.inStock)
    .slice(0, 12)
    .map((product) => ({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      colors: product.colors,
      status: product.status,
    }));

  return (
    <main className="min-h-screen bg-[#080909] text-[#f7f2e9]">
      <Header />
      <FittingRoom products={products} />
    </main>
  );
}
