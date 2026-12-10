"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Shirt, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const GOLD = "#c79a52";

const looks = [
  {
    id: "cobalt",
    name: "Cobalt artwork",
    category: "Round Necks",
    note: "Graphic energy, cut clean. The piece that starts the conversation.",
    image: "/images/elphino/collections/product-tee-cobalt-v3.png",
    alt: "Man wearing a cobalt Elphino artwork tee",
    glow: "rgba(37,84,196,0.5)",
  },
  {
    id: "teal",
    name: "Teal statement",
    category: "Shirts",
    note: "A shirt with a point of view — collar sharp, colour unapologetic.",
    image: "/images/elphino/collections/product-shirt-teal-v3.png",
    alt: "Man wearing a teal Elphino statement shirt",
    glow: "rgba(13,120,110,0.5)",
  },
  {
    id: "sage",
    name: "Sage studio",
    category: "Polos",
    note: "Quiet luxury. The polo, edited down to exactly what matters.",
    image: "/images/elphino/collections/product-polo-sage-v3.png",
    alt: "Man wearing a sage Elphino polo",
    glow: "rgba(120,140,100,0.45)",
  },
  {
    id: "rust",
    name: "Oxblood form",
    category: "Hoodies",
    note: "Weight, warmth, presence. Streetwear with a tailored spine.",
    image: "/images/elphino/collections/product-hoodie-rust-v3.png",
    alt: "Man wearing a rust Elphino hoodie",
    glow: "rgba(160,70,40,0.5)",
  },
];

const categories = [
  { name: "Polos", image: "/images/elphino/collections/product-polo-sage-v3.png", alt: "Elphino polo" },
  { name: "Round Necks", image: "/images/elphino/collections/product-tee-cobalt-v3.png", alt: "Elphino round neck tee" },
  { name: "Shirts", image: "/images/elphino/collections/product-shirt-teal-v3.png", alt: "Elphino shirt" },
  { name: "Hoodies", image: "/images/elphino/collections/product-hoodie-rust-v3.png", alt: "Elphino hoodie" },
];

export function ElphinoScrollExperience() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const look = looks[active];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setActive((value) => (value + 1) % looks.length), 4200);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="overflow-x-clip bg-[#070708] text-[#f5efe3]">
      {/* Hero — giant ELPHINO behind the model, house gold on black */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-all duration-1000"
          style={{ background: `radial-gradient(60% 50% at 50% 38%, ${look.glow}, transparent 70%)` }}
        />
        <p
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[16%] -translate-x-1/2 select-none whitespace-nowrap text-[24vw] font-black uppercase leading-none tracking-tight text-transparent lg:text-[19rem]"
          style={{ WebkitTextStroke: "1.5px rgba(199,154,82,0.4)" }}
        >
          Elphino
        </p>

        <div className="relative z-10 flex items-center justify-between px-6 pt-24 text-[10px] font-semibold uppercase tracking-[0.32em] text-white/45 sm:px-10 lg:px-16">
          <span>Elphino · Menswear</span>
          <span className="hidden sm:block">Creative. Expressive. Unapologetic.</span>
          <span>Est. House of Threads</span>
        </div>

        <div className="relative z-10 mx-auto mt-6 w-[min(78vw,380px)] lg:w-[420px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-[#c79a52]/35 shadow-[0_60px_120px_rgba(0,0,0,0.65)]">
            {looks.map((item, index) => (
              <div
                aria-hidden={index !== active}
                className="absolute inset-0 transition-all duration-1000"
                key={item.id}
                style={{
                  opacity: index === active ? 1 : 0,
                  transform: index === active ? "scale(1)" : "scale(1.06)",
                }}
              >
                <Image alt={item.alt} className="object-cover object-top" fill priority={index === 0} quality={95} sizes="(min-width: 1024px) 420px, 78vw" src={item.image} />
              </div>
            ))}
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-6 pb-5 pt-16">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ color: GOLD }}>
                {look.category} · {String(active + 1).padStart(2, "0")} / {String(looks.length).padStart(2, "0")}
              </span>
              <span className="mt-1 block font-serif text-3xl italic">{look.name}</span>
            </span>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2.5" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {looks.map((item, index) => (
              <button
                aria-label={`Show ${item.name}`}
                className="relative h-14 w-11 overflow-hidden rounded-lg border-2 transition-all duration-500"
                key={item.id}
                onClick={() => setActive(index)}
                style={{ borderColor: index === active ? GOLD : "transparent", opacity: index === active ? 1 : 0.45 }}
                type="button"
              >
                <Image alt="" className="object-cover object-top" fill quality={80} sizes="44px" src={item.image} />
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-6 pb-16 pt-10 text-center">
          <h1 className="font-serif text-[clamp(2.6rem,10vw,5rem)] leading-[1.02]" id="collections-heading">
            Art you can <span className="italic" style={{ color: GOLD }}>wear.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-white/60">{look.note}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-[12px] font-bold uppercase tracking-[0.18em] text-black transition-transform duration-300 hover:-translate-y-0.5"
              href="#shop"
              style={{ background: GOLD }}
            >
              Shop the collection <ArrowDown aria-hidden="true" className="size-4" />
            </a>
            <Link
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-7 text-[12px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#c79a52]"
              href="/try-on"
            >
              <Shirt aria-hidden="true" className="size-4" /> Try it on
            </Link>
          </div>
        </div>
      </section>

      {/* Gold marquee */}
      <div aria-hidden="true" className="overflow-hidden border-y border-[#c79a52]/30 bg-[#0d0c0a] py-3.5">
        <div className="flex w-max animate-[elphino-marquee_26s_linear_infinite] gap-10 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.34em]" style={{ color: GOLD }}>
          {Array.from({ length: 4 }).map((_, copy) => (
            <span className="flex gap-10" key={copy}>
              {["Polos", "Round Necks", "Shirts", "Hoodies", "Designer Collections", "State Themes", "Art You Can Wear"].map((word) => (
                <span className="flex items-center gap-10" key={word}>
                  {word} <span className="size-1.5 rotate-45 bg-[#c79a52]" />
                </span>
              ))}
            </span>
          ))}
        </div>
        <style>{`@keyframes elphino-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* Choose your canvas */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.34em]" style={{ color: GOLD }}>
          The wardrobe
        </p>
        <h2 className="mt-3 font-serif text-4xl leading-none sm:text-5xl">
          Choose your <span className="italic">canvas.</span>
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((category, index) => (
            <a
              className="group relative overflow-hidden rounded-[1.5rem] border border-white/10"
              href="#shop"
              key={category.name}
              style={{ transform: index % 2 === 1 ? "translateY(18px)" : undefined }}
            >
              <span className="relative block aspect-[3/4]">
                <Image alt={category.alt} className="object-cover object-top transition-transform duration-700 group-hover:scale-105" fill quality={95} sizes="(min-width: 1024px) 25vw, 50vw" src={category.image} />
              </span>
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-black/25 to-transparent px-5 pb-5 pt-16">
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-white/55">{String(index + 1).padStart(2, "0")}</span>
                  <span className="mt-1 block font-serif text-2xl">{category.name}</span>
                </span>
                <span className="grid size-10 place-items-center rounded-full border border-[#c79a52]/60 text-[#c79a52] transition-all group-hover:bg-[#c79a52] group-hover:text-black">
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Designer + Themes */}
      <section className="grid gap-4 px-6 pb-16 sm:px-10 lg:grid-cols-2 lg:px-16">
        <article className="relative overflow-hidden rounded-[1.75rem] border border-white/10">
          <span className="relative block aspect-[1500/575] lg:aspect-auto lg:h-full lg:min-h-[420px]">
            <Image alt="Elphino designer collection shirts" className="object-cover" fill quality={95} sizes="(min-width: 1024px) 50vw, 100vw" src="/assets/elphino/designer-landing/hero-shirts.webp" />
          </span>
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.32em]" style={{ color: GOLD }}>
              Designer collections
            </span>
            <span className="mt-2 block font-serif text-3xl leading-tight sm:text-4xl">
              Limited runs. <span className="italic">No repeats.</span>
            </span>
            <a className="mt-4 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-white" href="#shop">
              Explore designer <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </span>
        </article>

        <article className="relative overflow-hidden rounded-[1.75rem] border border-white/10">
          <span className="relative block aspect-[4/5] max-h-[560px] w-full lg:h-full lg:max-h-none lg:min-h-[420px]">
            <Image alt="Elphino New York state theme tee" className="object-cover object-top" fill quality={95} sizes="(min-width: 1024px) 50vw, 100vw" src="/assets/elphino/states/new-york/01-concrete-jungle-v3.webp" />
          </span>
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.32em]" style={{ color: GOLD }}>
              State themes
            </span>
            <span className="mt-2 block font-serif text-3xl leading-tight sm:text-4xl">
              Every state. <span className="italic">A story.</span>
            </span>
            <a className="mt-4 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-white" href="#shop">
              Explore themes <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </span>
        </article>
      </section>

      {/* Try-on invitation */}
      <section className="px-6 pb-20 sm:px-10 lg:px-16">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#c79a52]/35 bg-[#100e0a] px-6 py-12 text-center sm:px-12">
          <Sparkles aria-hidden="true" className="mx-auto size-7" style={{ color: GOLD }} />
          <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
            See it on <span className="italic" style={{ color: GOLD }}>you</span> first.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px] leading-7 text-white/60">
            Step into the AI fitting room — pick a piece, dress the model, or upload your own photo.
          </p>
          <Link
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-8 text-[12px] font-bold uppercase tracking-[0.18em] text-black transition-transform duration-300 hover:-translate-y-0.5"
            href="/try-on"
            style={{ background: GOLD }}
          >
            Open the fitting room <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
