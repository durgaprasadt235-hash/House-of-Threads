"use client";

import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { MAX_QUANTITY, setBagQuantity, useBag } from "@/lib/bag/store";

export function BagView() {
  const { items, count, subtotal } = useBag();

  if (items.length === 0) {
    return (
      <div className="mt-10 border-y border-black/15 py-14">
        <p className="font-serif text-2xl">Your bag is empty.</p>
        <Link className="mt-6 inline-flex min-h-12 items-center bg-black px-7 text-[11px] font-semibold uppercase tracking-[0.17em] text-white" href="/elphino/collections">Shop Elphino</Link>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
      <ul className="divide-y divide-black/12 border-y border-black/12">
        {items.map((item) => {
          const href = `/elphino/products/${item.productId}`;
          const details = `${item.name}, ${item.color}, size ${item.size}`;
          return (
            <li className="grid grid-cols-[92px_minmax(0,1fr)] gap-4 py-6 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-6" key={item.key}>
              <Link aria-label={`View ${item.name}`} className="relative aspect-[4/5] overflow-hidden bg-[#e9e2d8]" href={href}><Image alt="" className="object-contain" fill sizes="120px" src={item.image} /></Link>
              <div className="flex min-w-0 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="min-w-0 text-base font-medium"><Link className="underline-offset-4 hover:underline" href={href}>{item.name}</Link></h2>
                  <p className="shrink-0 text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <p className="mt-1 text-sm text-black/60">{item.color} · Size {item.size}</p>
                <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">
                  <div className="flex items-center border border-black/25">
                    <button aria-label={`Decrease quantity of ${details}`} className="grid size-11 place-items-center disabled:opacity-30" disabled={item.quantity <= 1} onClick={() => setBagQuantity(item.key, item.quantity - 1)} type="button"><Minus className="size-4" /></button>
                    <span aria-label={`Quantity ${item.quantity}`} className="min-w-8 text-center text-sm font-semibold">{item.quantity}</span>
                    <button aria-label={`Increase quantity of ${details}`} className="grid size-11 place-items-center disabled:opacity-30" disabled={item.quantity >= MAX_QUANTITY} onClick={() => setBagQuantity(item.key, item.quantity + 1)} type="button"><Plus className="size-4" /></button>
                  </div>
                  <button aria-label={`Remove ${details}`} className="min-h-11 text-sm underline underline-offset-4" onClick={() => setBagQuantity(item.key, 0)} type="button">Remove</button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <section aria-labelledby="bag-summary" className="h-fit border border-black/15 p-6">
        <h2 className="font-serif text-2xl" id="bag-summary">Summary</h2>
        <div aria-live="polite" className="mt-5 flex justify-between text-base font-semibold"><span>Subtotal ({count} {count === 1 ? "item" : "items"})</span><span>${subtotal.toFixed(2)}</span></div>
        <p className="mt-3 text-sm leading-6 text-black/65">Shipping and tax are not included.</p>
        <button className="mt-6 min-h-14 w-full cursor-not-allowed bg-black/45 px-5 text-[11px] font-semibold uppercase tracking-[0.17em] text-white" disabled type="button">Checkout opening soon</button>
        <p className="mt-3 text-sm leading-6 text-black/65">Online payment is not open yet. Your bag stays saved in this browser.</p>
        <Link className="mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4" href="/elphino/collections">Continue shopping</Link>
      </section>
    </div>
  );
}
