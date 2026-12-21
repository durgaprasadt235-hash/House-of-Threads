"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
    position: "object-[42%_12%]",
    word: "ELPHINO",
    fit: "portrait",
    spec: "GRAPHIC SERIES · STREET EDIT",
    theme: "radial-gradient(120% 90% at 85% 0%, #5a1f14 0%, #2a100c 45%, #0a0707 100%)",
  },
  {
    eyebrow: "The Walker Company",
    title: "Clean. Classic. Confident.",
    copy: "Refined layers and sharp tailoring for every day, and beyond.",
    cta: "Explore Walker",
    href: "/walker",
    image: "/images/home/walker-hero.png",
    alt: "Man wearing refined taupe smart-casual menswear beside modern architecture",
    position: "object-[58%_12%]",
    word: "WALKER",
    fit: "portrait",
    spec: "TAILORED LAYERS · EVERYDAY CLASSICS",
    theme: "radial-gradient(120% 90% at 85% 0%, #4a3a28 0%, #241b12 45%, #0a0806 100%)",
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
    word: "DESIGNER",
    fit: "wide",
    spec: "STATEMENT ART · PREMIUM ESSENTIALS",
    theme: "radial-gradient(120% 90% at 85% 0%, #0f3d36 0%, #08211d 45%, #050a09 100%)",
  },
  {
    eyebrow: "Designer Themes",
    title: "Every State. A Story.",
    copy: "Theme concepts inspired by places, states and the stories they carry.",
    cta: "Explore Themes",
    href: "/elphino/designer-themes",
    image: "/assets/elphino/states/new-york/01-concrete-jungle-v3.webp",
    alt: "Elphino New York Concrete Jungle designer t-shirt",
    position: "object-center",
    word: "THEMES",
    fit: "portrait",
    spec: "STATE STORIES · LIMITED CONCEPTS",
    theme: "radial-gradient(120% 90% at 85% 0%, #232a5e 0%, #121736 45%, #06070f 100%)",
  },
];

const totalSlides = slides.length + 1; // approved hero + creative slides

const particles = [
  { left: "8%", top: "18%", size: 7, delay: "0s", depth: 14 },
  { left: "18%", top: "34%", size: 4, delay: "0.8s", depth: 24 },
  { left: "46%", top: "14%", size: 5, delay: "1.6s", depth: 10 },
  { left: "62%", top: "26%", size: 8, delay: "0.4s", depth: 18 },
  { left: "88%", top: "16%", size: 4, delay: "1.2s", depth: 26 },
  { left: "36%", top: "52%", size: 4, delay: "2s", depth: 20 },
  { left: "74%", top: "62%", size: 6, delay: "0.6s", depth: 12 },
];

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

      {/* Creative live slides — reel-style: color theme morph, giant type behind image, floating particles, HUD */}
      {slides.map((slide, index) => {
        const visible = active === index + 1;
        return (
          <article
            aria-hidden={!visible}
            className={`absolute inset-x-0 bottom-0 top-[78px] overflow-hidden transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:top-[92px] ${visible ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}
            key={slide.eyebrow}
            style={{ background: slide.theme }}
          >
            {/* Ambient glow from the slide image */}
            <div aria-hidden="true" className="absolute inset-0">
              <Image alt="" className="scale-150 object-cover opacity-25 blur-3xl" fill loading="lazy" sizes="100vw" src={slide.image} />
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/80" />
            </div>

            {/* Giant outline word behind the image */}
            {visible && (
              <span
                aria-hidden="true"
                className="slide-ghost-word slide-word-in pointer-events-none absolute inset-x-0 top-10 z-[3] mix-blend-screen opacity-70 select-none whitespace-nowrap text-center font-serif text-[21vw] font-semibold leading-none lg:top-14 lg:text-[12.5rem]"
                key={`word-${active}`}
              >
                {slide.word}
              </span>
            )}

            {/* Floating gold particles with pointer parallax */}
            <div aria-hidden="true" className="absolute inset-0 z-[3]">
              {particles.map((particle, particleIndex) => (
                <span
                  className="absolute"
                  key={particleIndex}
                  style={{
                    left: particle.left,
                    top: particle.top,
                    transform: `translate(calc(var(--pointer-x, 0) * ${particle.depth}px), calc(var(--pointer-y, 0) * ${particle.depth}px))`,
                  }}
                >
                  <span
                    className="slide-float block rounded-full bg-[#e5b979] shadow-[0_0_18px_rgba(229,185,121,0.8)]"
                    style={{ width: particle.size, height: particle.size, animationDelay: particle.delay, opacity: 0.85 }}
                  />
                </span>
              ))}
            </div>

            {/* Image card breaking an outline frame */}
            <div className={slide.fit === "wide"
              ? "absolute inset-x-5 top-32 z-[2] aspect-[1500/575] sm:inset-x-10 lg:left-auto lg:right-16 lg:top-40 lg:w-[52%]"
              : "absolute right-5 top-24 z-[2] aspect-[4/5] w-[60%] max-w-[340px] sm:right-10 sm:w-[44%] lg:right-24 lg:top-24 lg:w-[30%] lg:max-w-[420px]"}>
              <div aria-hidden="true" className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border border-white/25" />
              <div className={`relative h-full w-full overflow-hidden rounded-[2rem] shadow-[0_50px_90px_rgba(0,0,0,0.6)] ${visible ? "slide-clip-in" : ""}`} key={visible ? `card-${active}` : "card-off"}>
                <Image
                  alt={slide.alt}
                  className={`object-cover ${slide.position} ${visible ? "slide-kenburns" : ""}`}
                  fill
                  key={visible ? `img-${active}` : "img-off"}
                  loading={index === 0 ? "eager" : "lazy"}
                  quality={95}
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  src={slide.image}
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>

            {/* Foreground copy with masked line reveals */}
            {visible && (
              <div className="relative z-[4] flex h-full flex-col justify-end px-6 pb-16 sm:px-10 lg:justify-center lg:px-16 lg:pb-0" key={`copy-${active}`}>
                <p className="slide-rise flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#e5b979]" style={{ animationDelay: "100ms" }}>
                  <span aria-hidden="true" className="h-px w-10 bg-[#d5a25d]" />
                  {String(index + 1).padStart(2, "0")} — {slide.eyebrow}
                </p>
                <span className="mt-4 block overflow-hidden">
                  <h2 className="slide-rise max-w-[15ch] font-serif text-[clamp(2.5rem,10.5vw,4.6rem)] leading-[1.0] text-[#fffdfa]" style={{ animationDelay: "220ms" }}>{slide.title}</h2>
                </span>
                <p className="slide-rise mt-3 max-w-sm text-sm leading-6 text-white/72" style={{ animationDelay: "360ms" }}>{slide.copy}</p>
                <div className="slide-rise mt-7 flex flex-wrap items-center gap-5" style={{ animationDelay: "500ms" }}>
                  <Link
                    className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#d5a25d] px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d5a25d]"
                    href={slide.href}
                    tabIndex={visible ? 0 : -1}
                  >
                    {slide.cta}<ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <span className="hidden text-[10px] font-medium uppercase tracking-[0.28em] text-white/45 sm:block">{slide.spec}</span>
                </div>
              </div>
            )}

            {/* HUD: drag hint */}
            <span aria-hidden="true" className="absolute bottom-12 right-6 z-[4] hidden text-[10px] font-medium uppercase tracking-[0.3em] text-white/40 lg:block">
              Drag to explore
            </span>
          </article>
        );
      })}

      {/* Vertical dot rail */}
      <div className="absolute right-3 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center lg:right-6">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            aria-current={active === index}
            aria-label={index === 0 ? "Show main home hero" : `Show slide ${index}: ${slides[index - 1].eyebrow}`}
            className="group grid min-h-8 w-11 place-items-center"
            key={index}
            onClick={() => goTo(index)}
            type="button"
          >
            <span aria-hidden="true" className={`block rounded-full transition-all duration-500 ${active === index ? "h-7 w-[3px] bg-[#d5a25d]" : "size-[5px] bg-white/35 group-hover:bg-white/65"}`} />
          </button>
        ))}
      </div>

      {/* Gold-thread progress segments */}
      <div className="absolute inset-x-5 bottom-0 z-20 flex gap-1.5 sm:inset-x-8 lg:inset-x-16">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            aria-current={active === index}
            aria-label={index === 0 ? "Show main home hero" : `Show slide ${index}: ${slides[index - 1].eyebrow}`}
            className="group flex h-11 flex-1 items-center"
            key={index}
            onClick={() => goTo(index)}
            type="button"
          >
            <span className="block h-[3px] w-full overflow-hidden rounded-full bg-white/22">
              {index < active && <span className="block h-full w-full bg-[#d5a25d]" />}
              {index === active && (
                <span
                  className="slide-progress-fill block h-full w-full bg-[#d5a25d]"
                  key={`progress-${active}`}
                  style={{ animationDuration: active === 0 ? "3500ms" : "4000ms", animationPlayState: paused ? "paused" : "running" }}
                />
              )}
            </span>
          </button>
        ))}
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
