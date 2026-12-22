"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";

const INK = "#1b1712";
const GOLD = "#b67f3a";

const pieces = [
  { id: "hoodie-rust", href: "/elphino/products/dev-hoodie-01", name: "Hoodie", colorway: "in Rust", category: "Hoodies", note: "Heavyweight warmth with a tailored spine.", image: "/images/elphino/collections/product-hoodie-rust-v3.png", alt: "Man in a rust Elphino hoodie" },
  { id: "tee-cream", href: "/elphino/products/dev-tee-01", name: "Artwork Tee", colorway: "in Pearl", category: "Round Necks", note: "Gallery print on a clean cream canvas.", image: "/images/elphino/collections/product-tee-cream-v3.png", alt: "Man in a cream Elphino artwork tee" },
  { id: "polo-sage", href: "/elphino/collections?category=Polos#shop", name: "Polo", colorway: "in Sage", category: "Polos", note: "Quiet luxury, edited to what matters.", image: "/images/elphino/collections/product-polo-sage-v3.png", alt: "Man in a sage Elphino polo" },
  { id: "tee-cobalt", href: "/elphino/products/dev-tee-02", name: "Artwork Tee", colorway: "in Cobalt", category: "Round Necks", note: "Graphic energy, cut clean.", image: "/images/elphino/collections/product-tee-cobalt-v3.png", alt: "Man in a cobalt Elphino artwork tee" },
  { id: "shirt-teal", href: "/elphino/products/dev-shirt-02", name: "Statement Shirt", colorway: "in Teal", category: "Shirts", note: "Collar sharp, colour unapologetic.", image: "/images/elphino/collections/product-shirt-teal-v3.png", alt: "Man in a teal Elphino statement shirt" },
  { id: "shirt-yellow", href: "/elphino/products/dev-shirt-01", name: "Statement Shirt", colorway: "in Solar", category: "Shirts", note: "Sunlight, tailored. Impossible to ignore.", image: "/images/elphino/collections/product-shirt-yellow-v3.png", alt: "Man in a yellow Elphino statement shirt" },
  { id: "botanica", href: "/elphino/designer-themes/botanica", name: "Designer Piece", colorway: "in Botanica", category: "Designer", note: "Limited run. No repeats.", image: "/assets/elphino/designer-landing/botanica.webp", alt: "Elphino Botanica designer piece" },
  { id: "cosmic", href: "/elphino/designer-themes/cosmic-journey", name: "Designer Piece", colorway: "in Cosmic", category: "Designer", note: "A journey you can wear.", image: "/assets/elphino/designer-landing/cosmic-journey.webp", alt: "Elphino Cosmic Journey designer piece" },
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

function Hanger() {
  return (
    <span aria-hidden="true" className="relative mx-auto block h-9 w-16">
      <span className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#4a4034] border-b-transparent" />
      <span className="absolute left-1/2 top-3.5 h-3 w-[2px] -translate-x-1/2 bg-[#4a4034]" />
      <span className="absolute bottom-0 left-0 h-[2px] w-full origin-center rotate-[7deg] rounded bg-[#6b5d49]" />
      <span className="absolute bottom-0 left-0 h-[2px] w-full origin-center -rotate-[7deg] rounded bg-[#6b5d49]" />
    </span>
  );
}

export function ElphinoScrollExperience() {
  const stageRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(stageRef);
  const [lettersIn, setLettersIn] = useState(false);
  const [lettersGif, setLettersGif] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;
    (async () => {
      try {
        const parts = await Promise.all(
          [0, 1, 2, 3].map(async (i) => (await fetch(`/videos/elphino-letters-${i}.txt`)).text()),
        );
        if (cancelled) return;
        const binary = atob(parts.join(""));
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        objectUrl = URL.createObjectURL(new Blob([bytes], { type: "image/gif" }));
        setLettersGif(objectUrl);
      } catch {}
    })();
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);
  const [dragOffset, setDragOffset] = useState(0);
  const [detail, setDetail] = useState<number | null>(null);
  const [side, setSide] = useState<"front" | "back">("front");
  const [size, setSize] = useState("M");
  const [email, setEmail] = useState("");
  const [signedUp, setSignedUp] = useState(false);
  const dragStart = useRef<{ x: number; offset: number } | null>(null);

  useEffect(() => {
    const el = lettersRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setLettersIn(true)),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const float = clamp(progress * (pieces.length - 1) + dragOffset, 0, pieces.length - 1);
  const active = Math.min(pieces.length - 1, Math.round(float));
  const piece = pieces[active];

  const goTo = (index: number) => {
    const el = stageRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.offsetTop + (clamp(index / (pieces.length - 1)) * total);
    setDragOffset(0);
    window.scrollTo({ top, behavior: "smooth" });
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragStart.current = { x: event.clientX, offset: dragOffset };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current) return;
    setDragOffset(clamp(dragStart.current.offset - (event.clientX - dragStart.current.x) / 220, -float + dragOffset, pieces.length - 1 - float + dragOffset));
  };
  const onPointerUp = () => {
    dragStart.current = null;
    setDragOffset((value) => Math.round(value + progress * (pieces.length - 1)) - progress * (pieces.length - 1));
  };

  return (
    <div className="overflow-x-clip bg-[#ede5d8] text-[#1b1712]">
      {/* Nav — letterspaced serif wordmark, uppercase links, Bag */}
      <header className="sticky top-0 z-50 flex items-center justify-between bg-[#ede5d8]/90 px-6 py-5 backdrop-blur-md sm:px-10 lg:px-14">
        <Link className="font-serif text-lg tracking-[0.55em]" href="/">
          ELPHINO
        </Link>
        <nav aria-label="Elphino" className="flex items-center gap-6 text-[11px] font-medium uppercase tracking-[0.22em] text-black/60 sm:gap-9">
          <a className="hidden hover:text-black sm:block" href="#rail">The Rail</a>
          <a className="hidden hover:text-black sm:block" href="#shop">Collections</a>
          <Link className="hidden hover:text-black sm:block" href="/try-on">Fitting Room</Link>
          <Link className="text-black" href="/bag">Bag</Link>
        </nav>
      </header>

      {/* The rail — diagonal 3D clothing rack, scroll + drag */}
      <div className="relative h-[340vh]" id="rail" ref={stageRef}>
        <section aria-label="The Elphino rail" className="sticky top-0 h-[100svh] overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(90% 80% at 50% 30%, #f5f0e6, #e9e1d3 75%)" }} />

          {/* Diagonal rod */}
          <div aria-hidden="true" className="absolute left-[-6%] top-[30%] h-[3px] w-[112%] origin-left rotate-[7deg] rounded-full bg-gradient-to-r from-[#3d352a] via-[#6b5d49] to-[#3d352a] shadow-[0_10px_24px_rgba(60,45,25,0.35)]" />

          {/* Garments travelling the rail */}
          <div
            className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            role="presentation"
          >
            {pieces.map((item, index) => {
              const distance = index - float;
              const scale = distance < 0 ? Math.max(0.35, 1 + distance * 0.55) : Math.max(0.42, 1 - distance * 0.13);
              const x = distance < 0 ? distance * 46 : distance * 13.5;
              const y = distance < 0 ? -distance * 4 : distance * 2.2;
              return (
                <button
                  aria-label={`${item.name} ${item.colorway}`}
                  className="absolute left-[6%] top-[24%] w-[52vw] max-w-[330px] text-left transition-[opacity] duration-300 sm:left-[9%] sm:w-[300px] lg:left-[11%]"
                  key={item.id}
                  onClick={() => (index === active ? setDetail(index) : goTo(index))}
                  style={{
                    transform: `translate(${x}vw, ${y}vh) scale(${scale}) rotateY(${distance > 0 ? -16 : 0}deg) rotate(${clamp(distance, -1, 1) * 1.6}deg)`,
                    transformStyle: "preserve-3d",
                    opacity: distance < -0.9 ? 0 : 1 - clamp(distance - 3.2) * 0.55,
                    zIndex: 30 - Math.round(Math.abs(distance) * 4),
                    filter: `drop-shadow(0 34px 30px rgba(60,45,25,${index === active ? 0.35 : 0.2}))`,
                    pointerEvents: distance < -0.9 ? "none" : "auto",
                  }}
                  type="button"
                >
                  <Hanger />
                  <span className="relative block aspect-[3/4] overflow-hidden rounded-[4px]">
                    <Image alt={item.alt} className="object-cover object-top" fill priority={index === 0} quality={95} sizes="(min-width: 640px) 300px, 52vw" src={item.image} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Drag handle */}
          <span aria-hidden="true" className="pointer-events-none absolute left-[46%] top-[58%] z-40 grid size-11 place-items-center rounded-full bg-white shadow-[0_14px_30px_rgba(60,45,25,0.3)] sm:left-[42%]">
            <span className="flex gap-1">
              <span className="size-1 rounded-full bg-black/50" />
              <span className="size-1 rounded-full bg-black/50" />
              <span className="size-1 rounded-full bg-black/50" />
            </span>
          </span>

          {/* Active piece info — right on desktop, bottom-left on mobile */}
          <div className="absolute bottom-28 left-6 z-40 max-w-[78vw] sm:bottom-auto sm:left-auto sm:right-10 sm:top-1/2 sm:w-[300px] sm:-translate-y-1/2 lg:right-16" key={piece.id}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em]" style={{ color: GOLD }}>
              {piece.category} · The Rail
            </p>
            <h2 className="mt-2 font-serif text-4xl leading-[1.04] sm:text-5xl" id="collections-heading">
              {piece.name} <span className="italic">{piece.colorway}</span>
            </h2>
            <p className="mt-3 max-w-[260px] text-sm leading-6 text-black/55">{piece.note}</p>
            <button
              className="mt-5 inline-flex items-center gap-2 border-b border-black/70 pb-1 text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors hover:text-[#b67f3a]"
              onClick={() => setDetail(active)}
              type="button"
            >
              Take one off <ArrowRight aria-hidden="true" className="size-3.5" />
            </button>
          </div>

          {/* Bottom HUD */}
          <div className="absolute inset-x-6 bottom-7 z-40 flex items-center gap-5 sm:inset-x-10 lg:inset-x-14">
            <div className="flex gap-2.5">
              <button aria-label="Previous piece" className="grid size-11 place-items-center rounded-full border border-black/25 transition-colors hover:bg-[#1b1712] hover:text-white" onClick={() => goTo(Math.max(0, active - 1))} type="button">
                <ArrowLeft aria-hidden="true" className="size-4" />
              </button>
              <button aria-label="Next piece" className="grid size-11 place-items-center rounded-full border border-black/25 transition-colors hover:bg-[#1b1712] hover:text-white" onClick={() => goTo(Math.min(pieces.length - 1, active + 1))} type="button">
                <ArrowRight aria-hidden="true" className="size-4" />
              </button>
            </div>
            <p className="text-sm tabular-nums text-black/60">
              {String(active + 1).padStart(2, "0")} / {String(pieces.length).padStart(2, "0")}
            </p>
            <span aria-hidden="true" className="relative h-px flex-1 bg-black/15">
              <span className="absolute left-0 top-0 h-px bg-[#1b1712] transition-[width] duration-200" style={{ width: `${(float / (pieces.length - 1)) * 100}%` }} />
            </span>
            <p className="hidden text-[10px] font-medium uppercase tracking-[0.28em] text-black/45 sm:block">Scroll or drag the rail</p>
          </div>
        </section>
      </div>

      {/* Editorial */}
      <section className="relative overflow-hidden">
        <span className="relative block aspect-[4/5] max-h-[92svh] w-full sm:aspect-[16/10]">
          <Image alt="Man wearing Elphino menswear" className="object-cover object-[42%_15%]" fill quality={95} sizes="100vw" src="/images/home/elphino-hero.png" />
        </span>
        <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <span className="absolute bottom-10 left-6 sm:left-10 lg:left-14">
          <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-white/70">Elphino · Menswear</span>
          <span className="mt-2 block font-serif text-5xl leading-[1.02] text-white sm:text-7xl">
            One man,
            <span className="block italic">eight pieces.</span>
          </span>
        </span>
      </section>

      {/* Cut once + the letters */}
      <div className="relative" ref={lettersRef}>
        <section className="overflow-hidden pb-8 pt-16">
          <div className="px-6 sm:px-10 lg:px-14">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em]" style={{ color: GOLD }}>
              The Elphino standard
            </p>
            <h2 className="mt-3 font-serif text-6xl leading-none sm:text-8xl">Cut once.</h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-black/55">
              Every piece is cut once, in a limited run, and never repeated. When the rail changes, the last cut is gone.
            </p>
          </div>
          <div aria-hidden="true" className="mt-8 flex select-none justify-center overflow-hidden">
            {lettersGif ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" className="w-full max-w-5xl" src={lettersGif} />
            ) : (
              <span className="font-serif text-[21vw] font-bold leading-[0.82] text-black/10 lg:text-[17rem]">ELPHINO</span>
            )}
          </div>
        </section>
      </div>

      {/* Mini rail + newsletter */}
      <section className="border-t border-black/10 px-6 pb-20 pt-10 sm:px-10 lg:px-14">
        <div aria-hidden="true" className="relative mx-auto max-w-5xl">
          <span className="absolute left-0 right-0 top-4 h-[2px] rounded bg-[#6b5d49]" />
          <div className="relative grid grid-cols-4 gap-3 sm:grid-cols-8">
            {pieces.map((item) => (
              <span key={item.id}>
                <Hanger />
                <span className="relative block aspect-[3/4] overflow-hidden rounded-[3px] shadow-[0_16px_28px_rgba(60,45,25,0.22)]">
                  <Image alt="" className="object-cover object-top" fill quality={85} sizes="(min-width: 640px) 12vw, 25vw" src={item.image} />
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-xl text-center">
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
            Hear when the <span className="italic">rail changes.</span>
          </h2>
          <p className="mt-3 text-sm leading-6 text-black/55">New cuts, limited runs, first access — no noise.</p>
          {signedUp ? (
            <p className="mt-7 text-sm font-medium" style={{ color: GOLD }}>
              You are on the list. Watch the rail.
            </p>
          ) : (
            <form
              className="mt-7 flex overflow-hidden rounded-full border border-black/20 bg-[#f5f0e6] p-1.5"
              onSubmit={(event) => {
                event.preventDefault();
                if (email.trim()) setSignedUp(true);
              }}
            >
              <input
                aria-label="Email address"
                className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-black/35"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email"
                type="email"
                value={email}
              />
              <button className="shrink-0 rounded-full bg-[#1b1712] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white" type="submit">
                Sign up
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Take one off — product detail overlay */}
      {detail !== null ? (
        <div aria-label={`${pieces[detail].name} ${pieces[detail].colorway}`} aria-modal="true" className="fixed inset-0 z-[70] overflow-y-auto bg-[#ede5d8]" role="dialog">
          <div className="flex items-center justify-between px-6 py-5 sm:px-10 lg:px-14">
            <span className="font-serif text-lg tracking-[0.55em]">ELPHINO</span>
            <button className="rounded-full border border-black/25 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-[#1b1712] hover:text-white" onClick={() => setDetail(null)} type="button">
              Back to rail •
            </button>
          </div>

          <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-28 pt-4 sm:px-10 lg:grid-cols-2 lg:px-14">
            <div className="relative mx-auto w-full max-w-[420px]">
              <Hanger />
              <div className="relative aspect-[3/4] overflow-hidden rounded-[4px] shadow-[0_50px_90px_rgba(60,45,25,0.35)]" style={{ transform: side === "back" ? "scaleX(-1)" : undefined }}>
                <Image alt={pieces[detail].alt} className="object-cover object-top" fill quality={95} sizes="(min-width: 1024px) 420px, 90vw" src={pieces[detail].image} />
              </div>
              <div className="absolute -bottom-16 left-1/2 flex -translate-x-1/2 rounded-full border border-black/20 bg-[#f5f0e6] p-1">
                {(["front", "back"] as const).map((value) => (
                  <button
                    className={`rounded-full px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors ${side === value ? "bg-[#1b1712] text-white" : "text-black/55"}`}
                    key={value}
                    onClick={() => setSide(value)}
                    type="button"
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 lg:pt-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em]" style={{ color: GOLD }}>
                {pieces[detail].category} · The Rail
              </p>
              <h2 className="mt-2 font-serif text-5xl leading-[1.04]">
                {pieces[detail].name} <span className="italic">{pieces[detail].colorway}</span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-black/55">{pieces[detail].note} Cut once, in a limited run — when it leaves the rail, it does not return.</p>

              <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.28em] text-black/45">Size</p>
              <div className="mt-3 flex gap-2">
                {["XS", "S", "M", "L", "XL"].map((value) => (
                  <button
                    className={`grid size-12 place-items-center border text-sm font-medium transition-colors ${size === value ? "border-[#1b1712] bg-[#1b1712] text-white" : "border-black/25 hover:border-black"}`}
                    key={value}
                    onClick={() => setSize(value)}
                    type="button"
                  >
                    {value}
                  </button>
                ))}
              </div>

              <Link
                className="mt-8 flex min-h-14 items-center justify-between rounded-full bg-[#1b1712] px-7 text-[12px] font-semibold uppercase tracking-[0.22em] text-white transition-transform duration-300 hover:-translate-y-0.5"
                href={pieces[detail].href}
                onClick={() => setDetail(null)}
              >
                Shop the piece <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-black/60 hover:text-black" href="/try-on">
                Try it on first <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>

              <div className="mt-10 divide-y divide-black/12 border-y border-black/12">
                {["Details & fit", "Fabric & care"].map((row) => (
                  <details className="group py-4" key={row}>
                    <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
                      {row}
                      <Plus aria-hidden="true" className="size-4 transition-transform group-open:rotate-45" />
                    </summary>
                    <p className="pt-3 text-sm leading-6 text-black/55">
                      {row === "Details & fit"
                        ? "Tailored through the body with room to move. True to size — take your usual size."
                        : "Premium breathable fabric. Cold gentle wash, dry in shade to protect the artwork."}
                    </p>
                  </details>
                ))}
              </div>

              <div className="mt-8 flex gap-2.5">
                <button aria-label="Previous piece" className="grid size-11 place-items-center rounded-full border border-black/25 transition-colors hover:bg-[#1b1712] hover:text-white" onClick={() => setDetail((detail + pieces.length - 1) % pieces.length)} type="button">
                  <ArrowLeft aria-hidden="true" className="size-4" />
                </button>
                <button aria-label="Next piece" className="grid size-11 place-items-center rounded-full border border-black/25 transition-colors hover:bg-[#1b1712] hover:text-white" onClick={() => setDetail((detail + 1) % pieces.length)} type="button">
                  <ArrowRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
