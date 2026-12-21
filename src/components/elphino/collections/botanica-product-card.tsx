"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { colorHex } from "@/data/elphino-constants";

export type BotanicaCardProduct = {
  categoryLabel: string;
  id: string;
  name: string;
  price: number;
  colors: string[];
  colorImages: Record<string, string>;
  colorBackImages: Record<string, string>;
  image: string;
  backImage?: string;
  galleryCount: number;
};

export function BotanicaProductCard({ product, priority = false }: { product: BotanicaCardProduct; priority?: boolean }) {
  const [color, setColor] = useState(product.colors[0] ?? "");
  const front = product.colorImages[color] || product.image;
  const back = product.colorBackImages[color] || product.backImage;
  const href = `/elphino/products/${product.id}`;
  const sizes = "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw";

  return (
    <article className="group min-w-0">
      <div className="relative aspect-square overflow-hidden bg-[#e9e2d8]">
        <Link aria-label={`View ${product.name} in ${color}`} className="absolute inset-0" href={href}>
          <Image alt={`${product.name} in ${color}, front view`} className="garment-card-front object-contain transition-transform duration-700 group-hover:scale-[1.015]" fill priority={priority} sizes={sizes} src={front} />
          {back ? <Image alt={`${product.name} in ${color}, back view`} className="garment-card-back object-contain transition-transform duration-700 group-hover:scale-[1.015]" fill sizes={sizes} src={back} /> : null}
        </Link>
        <span className="pointer-events-none absolute left-3 top-3 bg-black px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-white">{product.galleryCount} images</span>
      </div>
      <div className="pt-4">
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#99651f]">{product.categoryLabel} · {product.colors.length} {product.colors.length === 1 ? "color" : "colors"}</p>
        <div className="mt-1 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-medium"><Link className="inline-block py-2 underline-offset-4 hover:underline" href={href}>{product.name}</Link></h3>
            <p className="mt-1 text-sm font-semibold">${product.price.toFixed(2)}</p>
          </div>
          <Link aria-label={`Open ${product.name}`} className="grid size-11 shrink-0 place-items-center rounded-full bg-black text-white" href={href}><ArrowRight className="size-4" /></Link>
        </div>
        <fieldset className="mt-3">
          <legend className="text-[10px] uppercase tracking-[0.12em] text-black/60">Color · <span className="font-semibold text-black">{color}</span></legend>
          <div className="mt-2 flex flex-wrap gap-1">
            {product.colors.map((value) => (
              <button aria-label={`Show ${value}`} aria-pressed={color === value} className="grid size-11 place-items-center" key={value} onClick={() => setColor(value)} type="button">
                <span className={`size-7 rounded-full border ${color === value ? "border-black ring-2 ring-black ring-offset-2 ring-offset-[#f3ede3]" : "border-black/25"}`} style={{ backgroundColor: colorHex[value] }} />
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </article>
  );
}
