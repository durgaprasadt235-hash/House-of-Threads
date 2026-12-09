"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const looks = [
  {
    id: "before",
    name: "Before styling",
    titleA: "Before",
    titleB: "styling",
    copy: "The everyday hoodie. Comfortable, familiar — and ready for an edit.",
    image: "/images/elphino/collections/product-hoodie-rust-v3.png",
    alt: "Man in an Elphino rust hoodie",
    category: "Hoodies",
  },
  {
    id: "street",
    name: "Street edit",
    titleA: "Street",
    titleB: "edit",
    copy: "Cobalt artwork tee, graphic energy. Creative. Expressive. Fearless.",
    image: "/images/elphino/collections/product-tee-cobalt-v3.png",
    alt: "Man in an Elphino cobalt artwork tee",
    category: "Round Necks",
  },
  {
    id: "smart",
    name: "Smart edit",
    titleA: "Smart",
    titleB: "edit",
    copy: "Sage rich-cotton polo. Clean lines, sharp collar, effortless polish.",
    image: "/images/elphino/collections/product-polo-sage-v3.png",
    alt: "Man in an Elphino sage rich-cotton polo",
    category: "Polos",
  },
  {
    id: "power",
    name: "Power edit",
    titleA: "Power",
    titleB: "edit",
    copy: "Teal statement shirt. The look that walks in before you say a word.",
    image: "/images/elphino/collections/product-shirt-teal-v3.png",
    alt: "Man in an Elphino teal statement shirt",
    category: "Shirts",
  },
];

const carouselLooks = [
  ...looks.slice(1),
  {
    id: "cream",
    name: "Cream studio",
    titleA: "Cream",
    titleB: "studio",
    copy: "Cream artwork tee on premium cotton.",
    image: "/images/elphino/collections/product-tee-cream-v3.png",
    alt: "Man in an Elphino cream artwork tee",
    category: "Round Necks",
  },
  {
    id: "solar",
    name: "Solar form",
    titleA: "Solar",
    titleB: "form",
    copy: "Yellow statement shirt, made to be seen.",
    image: "/images/elphino/collections/product-shirt-yellow-v3.png",
    alt: "Man in an Elphino yellow statement shirt",
    category: "Shirts",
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

export function ElphinoScrollExperience() {
  const stageRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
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
  }, []);

  // Scroll choreography, mirroring the reel:
  // 0–0.18 racks build in perspective · 0.18–1 outfit morphs through looks
  const rackBuild = clamp(progress / 0.18);
  const morph = clamp((progress - 0.18) / 0.82);
  const stageFloat = morph * (looks.length - 1);
  const activeLook = Math.min(looks.length - 1, Math.round(stageFloat));
  const look = looks[activeLook];

  const scrollCarousel = (direction: 1 | -1) => {
    const track = carouselRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-look-card]");
    const step = card ? card.offsetWidth + 20 : 320;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const onCarouselScroll = () => {
    const track = carouselRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-look-card]");
    const step = card ? card.offsetWidth + 20 : 320;
    setCarouselIndex(clamp(Math.round(track.scrollLeft / step), 0, carouselLooks.length - 1));
  };

  return (
    <div className="bg-[#f3ead9] text-[#171512]">
      {/* Act 1 — editorial split hero */}
      <section className="relative grid min-h-[92svh] pt-[78px] lg:grid-cols-[55%_45%] lg:pt-[92px]">
        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#b67f3a]">Elphino · Menswear Studio</p>
          <h1 className="mt-5 font-serif text-[clamp(2.9rem,11vw,5.6rem)] leading-[1.02]" id="collections-heading">
            Personal style.
            <span className="block italic">Expertly edited.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-black/62">
            Designer polos, artwork tees, statement shirts and hoodies — scroll and watch one man switch through the looks.
          </p>
          <div className="mt-9">
            <a
              className="inline-flex min-h-13 items-center gap-3 bg-[#b67f3a] px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-transform duration-300 hover:-translate-y-0.5"
              href="#elphino-looks"
            >
              Explore the looks <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
          <p className="mt-12 text-[11px] font-medium uppercase tracking-[0.3em] text-black/40">Scroll to explore</p>
        </div>
        <div className="relative min-h-[62svh] overflow-hidden lg:min-h-full">
          <Image
            alt="Man wearing expressive Elphino menswear"
            className="object-cover object-[42%_18%]"
            fill
            loading="eager"
            priority
            quality={95}
            sizes="(min-width: 1024px) 45vw, 100vw"
            src="/images/home/elphino-hero.png"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>
      </section>

      {/* Act 2 — pinned transformation: racks build, outfit morphs */}
      <div className="relative h-[340vh]" ref={stageRef}>
        <section aria-label="Elphino outfit transformation" className="sticky top-0 flex h-[100svh] items-center overflow-hidden bg-[#faf6ec]">
          {/* Rack corridor, one-point perspective */}
          {(["left", "right"] as const).map((side) => (
            <div
              aria-hidden="true"
              className={`absolute inset-y-[12%] ${side === "left" ? "left-0 origin-left" : "right-0 origin-right"} hidden w-[30%] sm:block`}
              key={side}
              style={{
                opacity: rackBuild,
                transform: `perspective(900px) rotateY(${side === "left" ? 38 : -38}deg) scale(${0.55 + rackBuild * 0.45}) translateX(${(side === "left" ? -1 : 1) * (1 - rackBuild) * 60}px)`,
              }}
            >
              <div className="flex h-full flex-col justify-center gap-4">
                <div className="h-[3px] w-full rounded bg-[#8a7a5f]/70" />
                <div className="grid grid-cols-3 gap-3">
                  {rackImages.map((src, index) => (
                    <span className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-[0_18px_35px_rgba(60,45,20,0.25)]" key={`${side}-${index}`}>
                      <Image alt="" className="object-cover object-top" fill quality={85} sizes="12vw" src={src} />
                    </span>
                  ))}
                </div>
                <div className="h-[3px] w-full rounded bg-[#8a7a5f]/70" />
              </div>
            </div>
          ))}

          {/* Pinned model, outfit morphs with scroll */}
          <div className="relative z-10 mx-auto mb-[30svh] aspect-[3/4] h-[56svh] max-w-[82vw] overflow-hidden rounded-[2rem] shadow-[0_50px_100px_rgba(60,45,20,0.35)] sm:mb-0 sm:h-[76svh]">
            {looks.map((item, index) => {
              const distance = Math.abs(stageFloat - index);
              const opacity = clamp(1 - distance * 2.4);
              return (
                <div
                  aria-hidden={index !== activeLook}
                  className="absolute inset-0"
                  key={item.id}
                  style={{
                    opacity,
                    transform: `scale(${1.06 - clamp(1 - distance) * 0.06})`,
                    filter: `blur(${clamp(distance - 0.45) * 6}px)`,
                  }}
                >
                  <Image alt={item.alt} className="object-cover object-top" fill quality={95} sizes="(min-width: 640px) 55vh, 86vw" src={item.image} />
                </div>
              );
            })}
          </div>

          {/* Left HUD — choose your look */}
          <div
            className="absolute left-4 top-1/2 z-20 hidden w-[190px] -translate-y-1/2 rounded-3xl border border-black/8 bg-white/78 p-4 backdrop-blur-md transition-all duration-700 md:block lg:left-10"
            style={{ opacity: rackBuild, transform: `translateY(-50%) translateX(${(1 - rackBuild) * -24}px)` }}
          >
            <p className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.26em] text-black/70">
              Choose your look
              <span className="flex flex-col text-black/40">
                <ChevronUp aria-hidden="true" className="size-3.5" />
                <ChevronDown aria-hidden="true" className="-mt-1.5 size-3.5" />
              </span>
            </p>
            <div className="mt-4 space-y-3">
              {looks.map((item, index) => (
                <div
                  className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-500 ${index === activeLook ? "border-[#b67f3a]" : "border-transparent opacity-55"}`}
                  key={item.id}
                >
                  <span className="relative block aspect-[4/3]">
                    <Image alt="" className="object-cover object-top" fill quality={85} sizes="190px" src={item.image} />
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
            className="absolute inset-x-4 bottom-5 z-20 rounded-3xl border border-black/8 bg-white/88 p-4 backdrop-blur-md transition-all duration-700 sm:inset-x-auto sm:bottom-auto sm:right-4 sm:top-1/2 sm:w-[300px] sm:-translate-y-1/2 sm:p-5 lg:right-10"
            key={look.id}
            style={{ opacity: rackBuild }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#b67f3a]">Selected look</p>
            <h2 className="mt-1.5 font-serif text-2xl leading-tight sm:mt-2 sm:text-3xl">
              <span className="italic">{look.titleA}</span> <span className="font-sans text-[21px] font-bold uppercase tracking-tight sm:text-[26px]">{look.titleB}</span>
            </h2>
            <span aria-hidden="true" className="mt-2.5 block h-px w-full bg-black/12 sm:mt-3" />
            <p className="mt-2.5 text-[13px] leading-5 text-black/62 sm:mt-3 sm:text-sm sm:leading-6">{look.copy}</p>
            <Link
              className="mt-3.5 inline-flex min-h-10 items-center gap-2 bg-[#171512] px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#b67f3a] sm:mt-4 sm:min-h-11"
              href={`/try-on`}
            >
              Try it on <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>

          {/* Scroll progress tick */}
          <span aria-hidden="true" className="absolute right-2 top-1/2 z-20 h-36 w-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-black/12">
            <span className="block w-full bg-[#b67f3a]" style={{ height: `${progress * 100}%` }} />
          </span>

          <p className="absolute bottom-6 left-6 z-20 text-[11px] font-medium uppercase tracking-[0.3em] text-black/40">Scroll to explore</p>
        </section>
      </div>

      {/* Act 3 — curated looks carousel */}
      <section aria-label="Curated Elphino looks" className="overflow-hidden bg-[#faf6ec] pb-16 pt-6" id="elphino-looks">
        <div className="flex items-end justify-between px-6 sm:px-10 lg:px-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#b67f3a]">Curated looks</p>
            <h2 className="mt-2 font-serif text-4xl leading-none">
              The <span className="italic">edit.</span>
            </h2>
          </div>
          <p className="text-sm text-black/45">{carouselLooks.length} looks</p>
        </div>

        <div
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] sm:px-10 lg:px-16 [&::-webkit-scrollbar]:hidden"
          onScroll={onCarouselScroll}
          ref={carouselRef}
        >
          {carouselLooks.map((item, index) => (
            <article
              className={`relative w-[72vw] shrink-0 snap-center overflow-hidden rounded-[1.75rem] shadow-[0_35px_70px_rgba(60,45,20,0.28)] transition-all duration-500 sm:w-[340px] ${index === carouselIndex ? "scale-100 opacity-100" : "scale-[0.94] opacity-75"}`}
              data-look-card
              key={item.id}
            >
              <span className="relative block aspect-[3/4]">
                <Image alt={item.alt} className="object-cover object-top" fill quality={95} sizes="(min-width: 640px) 340px, 72vw" src={item.image} />
              </span>
              <span aria-hidden="true" className="absolute left-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-white/25 backdrop-blur-sm">
                <span className="size-2 rounded-full bg-white" />
              </span>
              <span aria-hidden="true" className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-white/25 backdrop-blur-sm">
                <span className="size-2 rounded-full bg-white" />
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/72 via-black/20 to-transparent px-5 pb-5 pt-14 text-white">
                <span className="block font-serif text-2xl">{item.name}</span>
                <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.26em] text-white/65">{item.category}</span>
              </span>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-6 sm:px-10 lg:px-16">
          <p className="text-base font-semibold">{carouselLooks[carouselIndex]?.name}</p>
          <p className="hidden text-[11px] font-medium uppercase tracking-[0.28em] text-black/45 sm:block">{carouselLooks[carouselIndex]?.category}</p>
          <p className="text-sm tabular-nums text-black/55">
            {carouselIndex + 1} / {String(carouselLooks.length).padStart(2, "0")}
          </p>
          <div className="flex items-center gap-3">
            <button
              aria-label="Previous look"
              className="grid size-11 place-items-center rounded-full border border-black/15 transition-colors hover:border-[#b67f3a] hover:text-[#b67f3a]"
              onClick={() => scrollCarousel(-1)}
              type="button"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              aria-label="Next look"
              className="grid size-11 place-items-center rounded-full border border-black/15 transition-colors hover:border-[#b67f3a] hover:text-[#b67f3a]"
              onClick={() => scrollCarousel(1)}
              type="button"
            >
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>
            <Link
              className="inline-flex min-h-11 items-center gap-2 bg-[#b67f3a] px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-transform duration-300 hover:-translate-y-0.5"
              href="/try-on"
            >
              Try this look <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
