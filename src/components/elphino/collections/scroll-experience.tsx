"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";

const ACCENT = "#ec1c74";

const looks = [
  {
    id: "before",
    name: "Before styling",
    titleA: "Before",
    titleB: "styling",
    copy: "Oversized rust hoodie and everyday basics — the starting point before the edit.",
    image: "/images/elphino/collections/product-hoodie-rust-v3.png",
    alt: "Man in an oversized rust hoodie before styling",
    category: "Hoodies",
  },
  {
    id: "street",
    name: "Street edit",
    titleA: "Street",
    titleB: "edit",
    copy: "Cobalt artwork tee with graphic energy. The street look, sharpened.",
    image: "/images/elphino/collections/product-tee-cobalt-v3.png",
    alt: "Man in a cobalt artwork tee, street edit",
    category: "Round Necks",
  },
  {
    id: "power",
    name: "Power tailoring",
    titleA: "Power",
    titleB: "tailoring",
    copy: "Teal statement shirt, clean collar, confident fit. The power look.",
    image: "/images/elphino/collections/product-shirt-teal-v3.png",
    alt: "Man in a teal statement shirt, power tailoring",
    category: "Shirts",
  },
];

const peekLook = {
  id: "solar",
  name: "Solar suit",
  image: "/images/elphino/collections/product-shirt-yellow-v3.png",
  alt: "Man in a yellow statement shirt",
};

const carouselLooks = [
  {
    id: "sage",
    name: "Sage studio",
    category: "Polos",
    image: "/images/elphino/collections/product-polo-sage-v3.png",
    alt: "Man in a sage polo",
  },
  { id: "street", name: "Street edit", category: "Round Necks", image: looks[1].image, alt: looks[1].alt },
  { id: "power", name: "Power tailoring", category: "Shirts", image: looks[2].image, alt: looks[2].alt },
  {
    id: "cream",
    name: "Pearl evening",
    category: "Round Necks",
    image: "/images/elphino/collections/product-tee-cream-v3.png",
    alt: "Man in a cream artwork tee",
  },
  { id: "solar", name: "Solar form", category: "Shirts", image: peekLook.image, alt: peekLook.alt },
  {
    id: "rust",
    name: "Oxblood form",
    category: "Hoodies",
    image: "/images/elphino/collections/product-hoodie-rust-v3.png",
    alt: "Man in a rust hoodie",
  },
];

const rackImages = [
  "/images/elphino/collections/product-polo-sage-v3.png",
  "/images/elphino/collections/product-tee-cobalt-v3.png",
  "/images/elphino/collections/product-shirt-yellow-v3.png",
  "/images/elphino/collections/product-hoodie-rust-v3.png",
  "/images/elphino/collections/product-tee-cream-v3.png",
  "/images/elphino/collections/product-shirt-teal-v3.png",
];

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function useScrollProgress(ref: RefObject<HTMLDivElement | null>) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      setProgress(total > 0 ? clamp(-rect.top / total) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
  return progress;
}

export function ElphinoScrollExperience() {
  const stageRef = useRef<HTMLDivElement>(null);
  const carouselStageRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(stageRef);
  const carouselProgress = useScrollProgress(carouselStageRef);

  // Reel choreography:
  // 0–0.14 model leaps out of the hero photo · 0.14–0.34 racks build in perspective
  // 0.34–1 outfit morphs Before styling → Street edit → Power tailoring
  const jump = clamp(progress / 0.14);
  const jumpArc = Math.sin(jump * Math.PI);
  const rackBuild = clamp((progress - 0.14) / 0.2);
  const morph = clamp((progress - 0.34) / 0.66);
  const stageFloat = morph * (looks.length - 1);
  const activeLook = Math.min(looks.length - 1, Math.round(stageFloat));
  const look = looks[activeLook];
  const introOpacity = clamp(1 - progress / 0.12);

  const carouselFloat = carouselProgress * (carouselLooks.length - 1);
  const carouselIndex = Math.min(carouselLooks.length - 1, Math.round(carouselFloat));

  return (
    <div className="bg-[#f6f0e4] text-[#141210]">
      {/* Cream nav, exactly like the concept */}
      <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-black/8 bg-[#fbf7ee]/92 px-5 py-3.5 backdrop-blur-md sm:px-8 lg:px-12">
        <Link className="text-sm font-bold uppercase tracking-[0.42em]" href="/">
          Elphino
        </Link>
        <nav aria-label="Elphino" className="hidden items-center gap-8 text-[13px] lowercase text-black/70 md:flex">
          <a className="border-b-2 pb-0.5 font-medium text-black" href="#elphino-looks" style={{ borderColor: ACCENT }}>
            the wardrobe
          </a>
          <a className="hover:text-black" href="#elphino-process">
            our approach
          </a>
          <a className="hover:text-black" href="/try-on">
            services
          </a>
        </nav>
        <Link
          className="inline-flex min-h-10 items-center gap-2 px-4 text-[12px] font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 sm:px-5"
          href="/try-on"
          style={{ background: ACCENT }}
        >
          Book a consultation <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </header>

      {/* Act 1 — editorial split hero */}
      <section className="grid min-h-[calc(100svh-61px)] lg:grid-cols-[55%_45%]">
        <div className="flex flex-col justify-center bg-[#f3ead9] px-6 py-14 sm:px-10 lg:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em]" style={{ color: ACCENT }}>
            Personal Styling Studio
          </p>
          <h1 className="mt-5 font-serif text-[clamp(2.9rem,11vw,5.8rem)] leading-[1.02]" id="collections-heading">
            Personal style.
            <span className="block italic">Expertly edited.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-black/60">
            Personal styling, wardrobe edits and occasion dressing — for men.
          </p>
          <div className="mt-9">
            <a
              className="inline-flex items-center gap-3 px-9 py-4 text-[13px] font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
              href="#elphino-process"
              style={{ background: ACCENT }}
            >
              Explore the looks <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
        <div className="relative min-h-[62svh] overflow-hidden lg:min-h-full">
          <Image
            alt="Man in Elphino menswear standing before a dark storefront"
            className="object-cover object-[42%_12%]"
            fill
            loading="eager"
            priority
            quality={95}
            sizes="(min-width: 1024px) 45vw, 100vw"
            src="/images/home/elphino-hero.png"
          />
        </div>
      </section>

      {/* Act 2 — pinned white void: jump, racks build, outfit morphs */}
      <div className="relative h-[380vh]" id="elphino-process" ref={stageRef}>
        <section aria-label="The styling process" className="sticky top-0 flex h-[100svh] items-center overflow-hidden bg-white">
          {/* Section intro, fades as the process starts */}
          <div className="absolute left-6 top-24 z-10 sm:left-10 lg:left-16" style={{ opacity: introOpacity }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em]" style={{ color: ACCENT }}>
              Elphino
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,8vw,4rem)] leading-[1.02]">
              The styling
              <span className="block italic">process.</span>
            </h2>
          </div>

          {/* Rack corridor, one-point perspective */}
          {(["left", "right"] as const).map((side) => (
            <div
              aria-hidden="true"
              className={`absolute inset-y-[14%] ${side === "left" ? "left-0 origin-left" : "right-0 origin-right"} hidden w-[31%] sm:block`}
              key={side}
              style={{
                opacity: rackBuild,
                transform: `perspective(900px) rotateY(${side === "left" ? 40 : -40}deg) scale(${0.35 + rackBuild * 0.65}) translateX(${(side === "left" ? -1 : 1) * (1 - rackBuild) * 90}px)`,
              }}
            >
              <div className="flex h-full flex-col justify-center gap-4">
                <div className="h-[3px] w-full rounded bg-[#9a8d78]/80" />
                <div className="grid grid-cols-3 gap-3">
                  {rackImages.map((src, index) => (
                    <span className="relative aspect-[3/4] overflow-hidden rounded-lg shadow-[0_18px_35px_rgba(60,45,20,0.22)]" key={`${side}-${index}`}>
                      <Image alt="" className="object-cover object-top" fill quality={85} sizes="12vw" src={src} />
                    </span>
                  ))}
                </div>
                <div className="h-[3px] w-full rounded bg-[#9a8d78]/80" />
                <div className="grid grid-cols-3 gap-3 opacity-80">
                  {rackImages.slice().reverse().map((src, index) => (
                    <span className="relative aspect-[4/3] overflow-hidden rounded-lg" key={`${side}-shelf-${index}`}>
                      <Image alt="" className="object-cover object-top" fill quality={80} sizes="12vw" src={src} />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Pinned model: leaps in, then outfit morphs */}
          <div
            className="relative z-10 mx-auto mb-[26svh] aspect-[3/4] h-[54svh] max-w-[80vw] overflow-hidden rounded-[1.75rem] shadow-[0_50px_100px_rgba(40,30,15,0.3)] sm:mb-0 sm:h-[78svh]"
            style={{
              transform: `translateY(${-jumpArc * 46}px) scale(${0.82 + jump * 0.18 + jumpArc * 0.1}) rotate(${jumpArc * -2}deg)`,
              filter: `blur(${jumpArc * 3}px)`,
            }}
          >
            {looks.map((item, index) => {
              const distance = Math.abs(stageFloat - index);
              return (
                <div
                  aria-hidden={index !== activeLook}
                  className="absolute inset-0"
                  key={item.id}
                  style={{
                    opacity: clamp(1 - distance * 2.4),
                    transform: `scale(${1.05 - clamp(1 - distance) * 0.05})`,
                    filter: `blur(${clamp(distance - 0.45) * 6}px)`,
                  }}
                >
                  <Image alt={item.alt} className="object-cover object-top" fill quality={95} sizes="(min-width: 640px) 58vh, 80vw" src={item.image} />
                </div>
              );
            })}
          </div>

          {/* Left HUD — choose your look */}
          <div
            className="absolute left-4 top-1/2 z-20 hidden w-[196px] -translate-y-1/2 rounded-2xl border border-black/8 bg-white/82 p-4 backdrop-blur-md transition-opacity duration-500 md:block lg:left-10"
            style={{ opacity: rackBuild }}
          >
            <p className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.24em] text-black/70">
              Choose your look
              <span className="flex flex-col text-black/40">
                <ChevronUp aria-hidden="true" className="size-3.5" />
                <ChevronDown aria-hidden="true" className="-mt-1.5 size-3.5" />
              </span>
            </p>
            <div className="mt-4 space-y-3">
              {[...looks, peekLook].map((item, index) => (
                <div
                  className={`relative overflow-hidden rounded-xl border-2 transition-all duration-500 ${index === activeLook ? "" : "border-transparent opacity-55"} ${index === looks.length ? "h-14" : ""}`}
                  key={item.id}
                  style={index === activeLook ? { borderColor: ACCENT } : undefined}
                >
                  <span className={`relative block ${index === looks.length ? "h-full" : "aspect-[4/3]"}`}>
                    <Image alt="" className="object-cover object-top" fill quality={85} sizes="196px" src={item.image} />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-6 text-[11px] font-medium text-white">
                    {item.name}
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right HUD — selected look */}
          <div
            className="absolute inset-x-4 bottom-5 z-20 rounded-2xl border border-black/8 bg-white/88 p-4 backdrop-blur-md transition-opacity duration-500 sm:inset-x-auto sm:bottom-auto sm:right-4 sm:top-1/2 sm:w-[300px] sm:-translate-y-1/2 sm:p-5 lg:right-10"
            key={look.id}
            style={{ opacity: rackBuild }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ color: ACCENT }}>
              Selected look
            </p>
            <h2 className="mt-1.5 font-serif text-2xl leading-tight sm:mt-2 sm:text-3xl">
              <span className="italic">{look.titleA}</span>{" "}
              <span className="font-sans text-[21px] font-bold uppercase tracking-tight sm:text-[26px]">{look.titleB}</span>
            </h2>
            <span aria-hidden="true" className="mt-2.5 block h-px w-full bg-black/12 sm:mt-3" />
            <p className="mt-2.5 text-[13px] leading-5 text-black/60 sm:mt-3 sm:text-sm sm:leading-6">{look.copy}</p>
          </div>

          {/* Scroll progress tick */}
          <span aria-hidden="true" className="absolute right-2 top-1/2 z-20 h-36 w-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-black/12">
            <span className="block w-full" style={{ height: `${progress * 100}%`, background: ACCENT }} />
          </span>

          <p className="absolute bottom-6 left-6 z-20 hidden text-[11px] font-medium uppercase tracking-[0.3em] text-black/40 sm:block">
            Scroll to explore
          </p>
        </section>
      </div>

      {/* Act 3 — curated looks, vertical scroll drives the row horizontally */}
      <div className="relative h-[320vh]" id="elphino-looks" ref={carouselStageRef}>
        <section aria-label="Curated looks" className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden bg-[#fbf7ee]">
          <div className="flex items-end justify-between px-6 sm:px-10 lg:px-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.34em]" style={{ color: ACCENT }}>
                Curated looks
              </p>
              <h2 className="mt-2 font-serif text-4xl leading-none">
                The <span className="italic">edit.</span>
              </h2>
            </div>
            <p className="text-sm text-black/45">{carouselLooks.length} looks</p>
          </div>

          <div
            className="mt-10 flex gap-5 px-[14vw] will-change-transform sm:px-[36vw]"
            style={{ transform: `translateX(calc(${-carouselFloat} * (min(72vw, 340px) + 20px)))` }}
          >
            {carouselLooks.map((item, index) => {
              const distance = Math.abs(carouselFloat - index);
              return (
                <article
                  className="relative w-[72vw] max-w-[340px] shrink-0 overflow-hidden rounded-[1.5rem] bg-[#e9e2d2] shadow-[0_35px_70px_rgba(60,45,20,0.28)]"
                  key={item.id}
                  style={{
                    transform: `scale(${1 - clamp(distance) * 0.08}) translateY(${clamp(distance) * 14}px)`,
                    opacity: 1 - clamp(distance) * 0.3,
                  }}
                >
                  <span className="relative block aspect-[3/4]">
                    <Image alt={item.alt} className="object-cover object-top" fill quality={95} sizes="(min-width: 640px) 340px, 72vw" src={item.image} />
                  </span>
                  <span aria-hidden="true" className="absolute left-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/30 backdrop-blur-sm">
                    <span className="size-2 rounded-full bg-white" />
                  </span>
                  <span aria-hidden="true" className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/30 backdrop-blur-sm">
                    <span className="size-2 rounded-full bg-white" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/72 via-black/20 to-transparent px-5 pb-5 pt-14 text-white">
                    <span className="block font-serif text-2xl">{item.name}</span>
                    <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.26em] text-white/65">{item.category}</span>
                  </span>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 px-6 sm:px-10 lg:px-16">
            <p className="text-base font-semibold">{carouselLooks[carouselIndex]?.name}</p>
            <p className="hidden text-[11px] font-medium uppercase tracking-[0.28em] text-black/45 sm:block">
              {carouselLooks[carouselIndex]?.category}
            </p>
            <p className="text-sm tabular-nums text-black/55">
              {carouselIndex + 1} / {String(carouselLooks.length).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-full border border-black/15 text-black/60">
                <ArrowLeft className="size-4" />
              </span>
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-full border border-black/15 text-black/60">
                <ArrowRight className="size-4" />
              </span>
              <Link
                className="inline-flex min-h-11 items-center gap-2 px-6 text-[12px] font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
                href="/try-on"
                style={{ background: ACCENT }}
              >
                Book a consultation <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
