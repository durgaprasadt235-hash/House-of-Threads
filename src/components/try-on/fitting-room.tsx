"use client";

import Image from "next/image";
import Link from "next/link";
import { Download, Heart, Loader2, Shirt, ShoppingBag, Upload, UserRound, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export type TryOnProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
  colors: string[];
  status?: string;
};

const presetModels = [
  { id: "elphino-model", label: "Elphino model", image: "/images/home/elphino-hero.png" },
  { id: "walker-model", label: "Walker model", image: "/images/home/walker-hero.png" },
];

type Phase = "idle" | "generating" | "result" | "error";

export function FittingRoom({ products }: { products: TryOnProduct[] }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [modelId, setModelId] = useState(presetModels[0].id);
  const [customPhoto, setCustomPhoto] = useState<File | null>(null);
  const [customPreview, setCustomPreview] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const requestRef = useRef(0);

  const activeProduct = products.find((product) => product.id === activeId) ?? null;

  const generate = useCallback(async (product: TryOnProduct, photo: File | null, presetId: string) => {
    const request = ++requestRef.current;
    setPhase("generating");
    setError(null);
    try {
      let avatar = photo;
      if (!avatar) {
        const preset = presetModels.find((model) => model.id === presetId) ?? presetModels[0];
        const response = await fetch(preset.image);
        if (!response.ok) throw new Error("Model photo could not be loaded.");
        const blob = await response.blob();
        avatar = new File([blob], `${preset.id}.png`, { type: blob.type || "image/png" });
      }
      const form = new FormData();
      form.set("avatar", avatar);
      form.set("productId", product.id);
      if (product.colors[0]) form.set("color", product.colors[0]);
      const response = await fetch("/api/virtual-try-on", { method: "POST", body: form });
      if (request !== requestRef.current) return;
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "The try-on could not be generated. Please try another front-facing photo.");
      }
      const blob = await response.blob();
      if (request !== requestRef.current) return;
      setResultUrl((previous) => {
        if (previous) URL.revokeObjectURL(previous);
        return URL.createObjectURL(blob);
      });
      setPhase("result");
    } catch (caught) {
      if (request !== requestRef.current) return;
      setError(caught instanceof Error ? caught.message : "The try-on could not be generated.");
      setPhase("error");
    }
  }, []);

  const tryOn = (product: TryOnProduct) => {
    setActiveId(product.id);
    setOpen(true);
    void generate(product, customPhoto, modelId);
  };

  const chooseModel = (presetId: string) => {
    setModelId(presetId);
    setCustomPhoto(null);
    setCustomPreview((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return null;
    });
    if (activeProduct) void generate(activeProduct, null, presetId);
  };

  const onUpload = (file: File | undefined) => {
    if (!file) return;
    setCustomPhoto(file);
    setCustomPreview((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return URL.createObjectURL(file);
    });
    setOpen(true);
    if (activeProduct) void generate(activeProduct, file, modelId);
  };

  const reset = () => {
    requestRef.current += 1;
    setPhase("idle");
    setError(null);
    setResultUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return null;
    });
    setActiveId(null);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleWishlist = (id: string) =>
    setWishlist((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="relative mx-auto w-full max-w-[1400px] px-4 pb-24 pt-28 sm:px-8 lg:pt-36">
      <h1 className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#e5b979]">AI Virtual Try-On</h1>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-serif text-4xl leading-none text-[#fffdfa] sm:text-5xl">New Arrivals</h2>
        <p className="text-sm text-white/55">{products.length} products · tap the shirt icon to wear it</p>
      </div>

      <div className="mt-10 flex items-start gap-8">
        {/* Fitting room rail — slides in from the left, grid stays live */}
        <aside
          aria-hidden={!open}
          className={`fixed inset-y-0 left-0 z-40 w-[min(92vw,380px)] overflow-y-auto border-r border-white/10 bg-[#101112] p-6 pt-24 shadow-[40px_0_80px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:sticky lg:top-28 lg:z-auto lg:max-h-[calc(100vh-9rem)] lg:shrink-0 lg:rounded-[1.75rem] lg:border lg:pt-6 lg:shadow-none ${
            open ? "translate-x-0 lg:w-[360px] lg:opacity-100" : "-translate-x-full lg:w-0 lg:overflow-hidden lg:border-transparent lg:p-0 lg:opacity-0"
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl text-[#fffdfa]">Fitting room</h2>
              <p className="mt-1 text-sm leading-5 text-white/55">Try any product to see how it looks on you.</p>
            </div>
            <button
              aria-label="Close fitting room"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#d5a25d] hover:text-[#e5b979]"
              onClick={() => setOpen(false)}
              type="button"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          {/* Portrait stage */}
          <div className="relative mt-6 aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-[#1a1b1c]">
            {phase === "result" && resultUrl ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={activeProduct ? `You wearing ${activeProduct.name}` : "Virtual try-on result"} className="h-full w-full object-cover object-top" src={resultUrl} />
                <a
                  aria-label="Download try-on photo"
                  className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-[#d5a25d] hover:text-black"
                  download="house-of-threads-try-on.jpg"
                  href={resultUrl}
                >
                  <Download aria-hidden="true" className="size-4" />
                </a>
              </>
            ) : (
              <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                <UserRound aria-hidden="true" className={`size-28 stroke-[0.7] text-white/18 ${phase === "generating" ? "opacity-60" : ""}`} />
                {phase === "generating" && (
                  <>
                    <Loader2 aria-hidden="true" className="mt-2 size-8 animate-spin text-[#d5a25d]" />
                    <p className="mt-4 text-sm font-medium text-white/85">Dressing your model…</p>
                    <p className="mt-1 text-xs leading-5 text-white/45">AI is fitting {activeProduct?.name ?? "your piece"} — this takes a few seconds.</p>
                  </>
                )}
                {phase === "idle" && <p className="mt-4 max-w-[24ch] text-sm leading-6 text-white/55">Pick a piece from the grid and tap its shirt icon to wear it here.</p>}
                {phase === "error" && (
                  <>
                    <p className="mt-4 text-sm font-medium text-[#e5b979]">Try-on is not ready yet</p>
                    <p className="mt-1 max-w-[30ch] text-xs leading-5 text-white/55">{error}</p>
                    {activeProduct && (
                      <button
                        className="mt-5 min-h-11 rounded-full bg-[#d5a25d] px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-black"
                        onClick={() => void generate(activeProduct, customPhoto, modelId)}
                        type="button"
                      >
                        Try again
                      </button>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          {activeProduct && phase === "result" && (
            <p className="mt-4 text-sm text-white/75">
              Wearing <span className="font-medium text-[#fffdfa]">{activeProduct.name}</span> · ${activeProduct.price}
            </p>
          )}

          {/* Model selector */}
          <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/45">Model</p>
          <div className="mt-3 flex gap-3">
            {presetModels.map((model) => (
              <button
                aria-label={`Use ${model.label}`}
                aria-pressed={!customPhoto && modelId === model.id}
                className={`relative size-16 overflow-hidden rounded-2xl border-2 transition-colors ${!customPhoto && modelId === model.id ? "border-[#d5a25d]" : "border-white/12 hover:border-white/35"}`}
                key={model.id}
                onClick={() => chooseModel(model.id)}
                type="button"
              >
                <Image alt={model.label} className="object-cover object-top" fill quality={90} sizes="64px" src={model.image} />
              </button>
            ))}
            {customPreview && (
              <span className="relative size-16 overflow-hidden rounded-2xl border-2 border-[#d5a25d]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="Your uploaded photo" className="h-full w-full object-cover object-top" src={customPreview} />
              </span>
            )}
          </div>
          <p className="mt-3 text-xs leading-5 text-white/45">Front-facing, full-body photos work best. Your photo is only used to generate this preview.</p>

          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/20 px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85 transition-colors hover:border-[#d5a25d] hover:text-[#e5b979]"
              onClick={() => fileRef.current?.click()}
              type="button"
            >
              <Upload aria-hidden="true" className="size-4" />
              Use my photo
            </button>
            <button className="text-sm font-medium text-[#e5b979] underline-offset-4 hover:underline" onClick={reset} type="button">
              Reset
            </button>
          </div>
          <input
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(event) => onUpload(event.target.files?.[0])}
            ref={fileRef}
            type="file"
          />
        </aside>

        {/* Product grid — stays interactive while the rail is open */}
        <section aria-label="Products" className="min-w-0 flex-1">
          <div className="grid grid-cols-2 gap-4 sm:gap-5 xl:grid-cols-3">
            {products.map((product) => {
              const isActive = activeId === product.id;
              const wished = wishlist.has(product.id);
              return (
                <article
                  className={`group relative overflow-hidden rounded-[1.5rem] border bg-[#141516] transition-colors ${isActive ? "border-[#d5a25d]/70" : "border-white/8 hover:border-white/20"}`}
                  key={product.id}
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      alt={product.name}
                      className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      fill
                      quality={95}
                      sizes="(min-width: 1280px) 30vw, 50vw"
                      src={product.image}
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-black/10" />

                    <div className="absolute left-3 top-3 flex flex-col gap-2">
                      <button
                        aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                        aria-pressed={wished}
                        className={`grid size-10 place-items-center rounded-full backdrop-blur-sm transition-colors ${wished ? "bg-[#d5a25d] text-black" : "bg-black/45 text-white hover:bg-[#d5a25d] hover:text-black"}`}
                        onClick={() => toggleWishlist(product.id)}
                        type="button"
                      >
                        <Heart aria-hidden="true" className="size-[18px]" fill={wished ? "currentColor" : "none"} />
                      </button>
                      <button
                        aria-label={`Try on ${product.name}`}
                        aria-pressed={isActive}
                        className={`grid size-10 place-items-center rounded-full backdrop-blur-sm transition-colors ${isActive ? "bg-[#d5a25d] text-black" : "bg-black/45 text-white hover:bg-[#d5a25d] hover:text-black"}`}
                        onClick={() => tryOn(product)}
                        type="button"
                      >
                        <Shirt aria-hidden="true" className="size-[18px]" />
                      </button>
                    </div>

                    {product.status && (
                      <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e5b979] backdrop-blur-sm">
                        {product.status}
                      </span>
                    )}

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-medium text-[#fffdfa]">{product.name}</h3>
                        <p className="mt-0.5 text-sm font-semibold text-[#e5b979]">${product.price}</p>
                      </div>
                      <Link
                        aria-label={`View ${product.name}`}
                        className="grid size-12 shrink-0 translate-x-2 translate-y-2 place-items-center rounded-tl-[1.75rem] bg-[#d5a25d] text-black transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3"
                        href={`/elphino/products/${product.id}`}
                      >
                        <ShoppingBag aria-hidden="true" className="size-5 -translate-x-1 -translate-y-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      {/* Floating entry pill, pinned like the reel */}
      {!open && (
        <button
          className="fixed bottom-5 left-5 z-40 inline-flex min-h-12 items-center gap-3 rounded-full border border-white/15 bg-[#141516]/92 py-1.5 pl-1.5 pr-5 text-left shadow-[0_20px_45px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5"
          onClick={() => setOpen(true)}
          type="button"
        >
          <span className="relative size-9 overflow-hidden rounded-full">
            <Image alt="" className="object-cover object-top" fill quality={90} sizes="36px" src={presetModels[0].image} />
          </span>
          <span>
            <span className="block text-[13px] font-semibold leading-tight text-[#fffdfa]">Try on</span>
            <span className="block text-[11px] leading-tight text-white/55">AI fitting room</span>
          </span>
        </button>
      )}
    </div>
  );
}
