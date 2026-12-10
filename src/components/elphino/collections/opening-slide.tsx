"use client";

import { useEffect, useRef } from "react";

/**
 * Elphino opening slide — the weave video supplied by the owner,
 * full-screen, muted autoplay, looping, Elphino logo bottom-left.
 * The mp4 is stored as base64 text chunks in public/videos/ and
 * reassembled into a blob URL on the client.
 */
export function ElphinoOpeningSlide() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;
    (async () => {
      try {
        const parts = await Promise.all(
          [0, 1, 2, 3].map(async (i) => {
            const res = await fetch(`/videos/elphino-opening-${i}.txt`);
            return res.text();
          }),
        );
        if (cancelled) return;
        const binary = atob(parts.join(""));
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        objectUrl = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
        for (const video of [videoRef.current, bgRef.current]) {
          if (video) {
            video.src = objectUrl;
            video.play().catch(() => {});
          }
        }
      } catch {}
    })();
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return (
    <section aria-label="Elphino" className="relative h-[100svh] min-h-[560px] lg:h-[100svh] overflow-hidden bg-[#b9beb4]">
      <video ref={bgRef} aria-hidden className="absolute inset-0 hidden h-full w-full scale-110 object-cover blur-2xl lg:block" autoPlay muted loop playsInline preload="auto" />
      <video ref={videoRef} className="absolute inset-0 h-full w-full object-cover lg:object-contain" autoPlay muted loop playsInline preload="auto" />
      <div aria-hidden className="absolute bottom-[5%] left-[6%] font-serif text-[clamp(15px,2.2vw,22px)] tracking-[0.42em] text-[#1b1712] rounded-full bg-[#ede5d8]/85 px-4 py-2 backdrop-blur">ELPHINO</div>
    </section>
  );
}
