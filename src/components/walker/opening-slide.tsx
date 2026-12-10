"use client";

import { useEffect, useRef } from "react";

export function WalkerOpeningSlide() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mobileRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;
    (async () => {
      try {
        const parts = await Promise.all(
          [0, 1, 2, 3, 4, 5].map(async (i) => (await fetch(`/videos/walker-opening-${i}.txt`)).text()),
        );
        if (cancelled) return;
        const binary = atob(parts.join(""));
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        objectUrl = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
        for (const video of [videoRef.current, mobileRef.current]) {
          if (video) { video.src = objectUrl; video.play().catch(() => {}); }
        }
      } catch {}
    })();
    return () => { cancelled = true; if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, []);

  return (
    <section aria-label="The Walker Company" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#0a1226]">
      <div className="absolute inset-0 hidden lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex flex-col items-start justify-end bg-[#0a1226] px-14 pb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em]" style={{ color: "#b67f3a" }}>The Walker Company</p>
          <p className="mt-4 max-w-xs font-serif text-5xl leading-tight" style={{ color: "#ede5d8" }}>Clean. Classic. Confident.</p>
        </div>
        <div className="relative h-full aspect-[9/16]">
          <video ref={videoRef} className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="auto" />
        </div>
        <div className="flex items-end justify-end bg-[#0a1226] px-14 pb-16">
          <p className="font-serif text-lg tracking-[0.42em]" style={{ color: "#ede5d8" }}>THE WALKER COMPANY</p>
        </div>
      </div>
      <video ref={mobileRef} className="absolute inset-0 h-full w-full object-cover lg:hidden" autoPlay muted loop playsInline preload="auto" />
    </section>
  );
}
