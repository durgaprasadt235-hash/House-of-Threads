"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { BrandPanel } from "@/components/home/brand-panel";
import { BrandLogo } from "@/components/home/brand-logo";
import { Monogram } from "@/components/home/monogram";

type Focus = "elphino" | "walker" | "none";

const slides = [
  {
    eyebrow: "Elphino",
    title: "Creative. Expressive. Fearless.",
    copy: "Graphic pieces made to be seen — everyday fits with an artist's edge.",
    cta: "Explore Elphino",
    href: "/elphino/collections",
    image: "/images/home/elphino-hero.png",
    alt: "Man wearing expressive black graphic menswear in an urban setting",
    position: "object-[42%_30%]",
  },
  {
    eyebrow: "The Walker Company",
    title: "Clean. Classic. Confident.",
    copy: "Refined layers and sharp tailoring for every day, and beyond.",
    cta: "Explore Walker",
    href: "/walker",
    image: "/images/home/walker-hero.png",
    alt: "Man wearing refined taupe smart-casual menswear beside modern architecture",
    position: "object-[58%_30%]",
  },
  {
    eyebrow: "Elphino Designer",
    title: "Art You Can Wear.",
    copy: "Designer collections with statement artwork on premium essentials.",
    cta: "Shop Designer",
    href: "/elphino/designer",
    image: "/assets/elphino/designer-landing/hero-shirts.webp",
    alt: "Elphino designer graphic shirts",
    position: "object-center",
  },
  {
    eyebrow: "Designer Themes",
    title: "Every State. A Story.",
    copy: "Theme concepts inspired by places, states and the stories they carry.",
    cta: "Explore Themes",
    href: "/elphino/designer-themes",
    image: "/assets/elphino/states/new-york/hero.webp",
    alt: "Elphino New York designer theme artwork",
    position: "object-center",
  },
];

const totalSlides = slides.length + 1; // approved hero + creative slides

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);
  const [focus, setFocus] = useState<Focus>("none");
  const [active, setActive] = useState(0); // 0 = approved hero
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const delay = active === 0 ? 3500 : 4000;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % totalSlides), delay);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  const goTo = (index: number) => setActive(((index % totalSlides) + totalSlides) % totalSlides);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    event.currentTarget.style.setProperty("--pointer-x", x.toFixed(3));
    event.currentTarget.style.setProperty("--pointer-y", y.toFixed(3));
  };

  const approvedVisible = active === 0;

  return (
    <section
      aria-labelledby="hero-heading"
      className="hero relative overflow-hidden bg-[#070808] pt-[78px] lg:min-h-[780px] lg:pt-[92px]"
      data-focus={focus}
      onPointerDown={(event) => { touchX.current = event.clientX; setPaused(true); }}
      onPointerLeave={() => { setFocus("none"); setPaused(false); heroRef.current?.style.setProperty("--pointer-x", "0"); heroRef.current?.style.setProperty("--pointer-y", "0"); }}
      onPointerMove={onPointerMove}
      onPointerUp={(event) => {
        if (touchX.current !== null) {
          const dx = event.clientX - touchX.current;
          if (Math.abs(dx) > 48) goTo(active + (dx < 0 ? 1 : -1));
        }
        touchX.current = null;
        setPaused(false);
      }}
      ref={heroRef}
    >
      {/* Approved hero — first thing the visitor sees */}
      <div
        aria-hidden={!approvedVisible}
        className={`transition-all duration-700 ease-out ${approvedVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-10 opacity-0"}`}
      >
        <div className="absolute inset-x-0 bottom-0 top-[78px] lg:top-[92px]">
          <button aria-label="Focus Elphino" className="hero-image hero-image-left absolute inset-y-0 left-0 w-[46%] cursor-default lg:w-[42%]" onFocus={() => setFocus("elphino")} onMouseEnter={() => setFocus("elphino")} tabIndex={approvedVisible ? 0 : -1} type="button">
            <Image alt="Man wearing expressive black graphic menswear in an urban setting" className="object-cover object-[42%_42%]" fill loading="eager" priority sizes="(min-width: 1024px) 42vw, 46vw" src="/images/home/elphino-hero.png" />
            <span className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-[#070808]" />
          </button>
          <button aria-label="Focus The Walker Company" className="hero-image hero-image-right absolute inset-y-0 right-0 w-[46%] cursor-default lg:w-[42%]" onFocus={() => setFocus("walker")} onMouseEnter={() => setFocus("walker")} tabIndex={approvedVisible ? 0 : -1} type="button">
            <Image alt="Man wearing refined taupe smart-casual menswear beside modern architecture" className="object-cover object-[58%_42%]" fill loading="eager" priority sizes="(min-width: 1024px) 42vw, 46vw" src="/images/home/walker-hero.png" />
            <span className="absolute inset-0 bg-gradient-to-l from-black/5 via-transparent to-[#070808]" />
          </button>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(6,7,7,.1)_0%,rgba(6,7,7,0)_25%,rgba(6,7,7,.94)_43%,rgba(6,7,7,.97)_50%,rgba(6,7,7,.94)_57%,rgba(6,7,7,0)_75%,rgba(6,7,7,.1)_100%)]" />
          <div className="pointer-events-none absolute inset-x-[30%] inset-y-0 bg-[radial-gradient(ellipse_at_center,rgba(23,25,24,.42),rgba(5,6,6,.86)_72%)]" />
        </div>

        <div className="hero-center relative z-10 mx-auto flex w-full max-w-[720px] flex-col items-center px-4 pb-14 pt-6 text-center sm:px-8 sm:pt-14 lg:min-h-[688px] lg:max-w-[650px] lg:justify-center lg:px-8 lg:pb-14 lg:pt-8 xl:max-w-[720px]">
          <div className="hero-identity flex flex-col items-center">
            <Monogram compact />
            <p className="mt-2 font-serif text-[15px] uppercase tracking-[0.35em] text-white/90 sm:text-lg lg:text-xl xl:text-[1.35rem]">The Outfit Co.</p>
            <span className="gold-stitch mt-3 h-px w-16 bg-[#d5a25d]" />
          </div>
          <h1 className="hero-title mt-5 text-balance font-serif text-[clamp(3.2rem,14vw,4.6rem)] leading-[0.98] tracking-[-0.025em] text-[#fffdfa] sm:max-w-[680px] lg:mt-6 lg:text-[clamp(3.5rem,4.6vw,5rem)] xl:leading-[0.95]" id="hero-heading">Everyday<br />& Beyond.</h1>
          <div aria-hidden="true" className="hero-ornament mt-5 flex items-center gap-5 text-[#d5a25d]"><span className="h-px w-16 bg-[#d5a25d]/80" /><span className="stitch-knot" /><span className="h-px w-16 bg-[#d5a25d]/80" /></div>
          <div className="brand-selectors mt-6 flex w-full items-stretch lg:mt-7" id="brands">
            <BrandPanel brand="elphino" cta="Explore Elphino" statement="Creative. Expressive. Fearless." />
            <span aria-hidden="true" className="my-2 w-px shrink-0 self-stretch bg-white/25" />
            <BrandPanel brand="walker" cta="Explore Walker" statement="Clean. Classic. Confident." />
          </div>
        </div>
      </div>

      {/* Creative live slides — take the hero's place after 3.5s, then rotate */}
      {slides.map((slide, index) => {
        const visible = active === index + 1;
        return (
          <article
            aria-hidden={!visible}
            className={`absolute inset-x-0 bottom-0 top-[78px] transition-all duration-700 ease-out lg:top-[92px] ${visible ? "z-10 translate-x-0 opacity-100" : "pointer-events-none translate-x-10 opacity-0"}`}
            key={slide.eyebrow}
          >
            <Image alt={slide.alt} className={`object-cover ${slide.position}`} fill loading={index === 0 ? "eager" : "lazy"} sizes="100vw" src={slide.image} />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10" />
            <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-16 text-center sm:px-10 lg:pb-20">
              <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#e5b979]">{slide.eyebrow}</p>
              <h2 className="mt-3 max-w-2xl text-balance font-serif text-[clamp(2rem,9vw,3.8rem)] leading-[1.02] text-[#fffdfa]">{slide.title}</h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-white/78">{slide.copy}</p>
              <Link
                className="group mt-6 inline-flex min-h-12 items-center gap-3 border border-[#d5a25d] bg-black/30 px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e5b979] backdrop-blur-sm transition-colors hover:bg-[#d5a25d] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d5a25d]"
                href={slide.href}
                tabIndex={visible ? 0 : -1}
              >
                {slide.cta}<ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        );
      })}

      {/* Slide controls */}
      <div className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-4">
        <button aria-label="Previous slide" className="grid size-9 place-items-center rounded-full border border-white/25 bg-black/35 text-white/85 backdrop-blur-sm transition-colors hover:border-[#d5a25d] hover:text-[#e5b979]" onClick={() => goTo(active - 1)} type="button">
          <ArrowLeft aria-hidden="true" className="size-4" />
        </button>
        <div className="flex items-center gap-2">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              aria-label={index === 0 ? "Show main home hero" : `Show slide ${index}: ${slides[index - 1].eyebrow}`}
              aria-current={active === index}
              className={`h-1.5 rounded-full transition-all duration-500 ${active === index ? "w-8 bg-[#d5a25d]" : "w-3 bg-white/35 hover:bg-white/60"}`}
              key={index}
              onClick={() => goTo(index)}
              type="button"
            />
          ))}
        </div>
        <button aria-label="Next slide" className="grid size-9 place-items-center rounded-full border border-white/25 bg-black/35 text-white/85 backdrop-blur-sm transition-colors hover:border-[#d5a25d] hover:text-[#e5b979]" onClick={() => goTo(active + 1)} type="button">
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </section>
  );
}

function MobileBrand({ alt, brand, image }: { alt: string; brand: "elphino" | "walker"; image: string }) {
  const isElphino = brand === "elphino";
  const href = isElphino ? "/elphino/collections" : "/walker";
  return (
    <article className="relative min-h-[610px] overflow-hidden border-t border-white/10" id={brand}>
      <Image alt={alt} className={`object-cover ${isElphino ? "object-[42%_center]" : "object-[56%_center]"}`} fill sizes="100vw" src={image} />
      <div className={`absolute inset-0 ${isElphino ? "bg-gradient-to-t from-black via-black/15 to-transparent" : "bg-gradient-to-t from-black via-black/5 to-transparent"}`} />
      <div className="absolute inset-x-0 bottom-0 p-7 pb-9 text-center">
        <BrandLogo brand={brand} />
        <p className="mt-2 text-sm tracking-wide text-white/80">{isElphino ? "Creative. Expressive. Fearless." : "Clean. Classic. Confident."}</p>
        <Link className="group mt-5 inline-flex min-h-12 items-center gap-3 border border-[#d5a25d] px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e5b979]" href={href}>Explore {isElphino ? "Elphino" : "Walker"}<ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></Link>
      </div>
    </article>
  );
}
