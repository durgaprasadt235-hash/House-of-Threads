"use client";

import { useEffect, useRef } from "react";

/**
 * Walker Company opening slide — birth of cloth to finished shirt,
 * full-screen, muted autoplay, looping. Stored as base64 text chunks
 * in public/videos/ and reassembled into a blob URL on the client.
 */
export function WalkerOpeningSlide() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;
    (async () => {
      try {
        const parts = await Promise.all(
          [0, 1, 2, 3].map(async (i) => (await fetch(`/videos/walker-opening-${i}.txt`)).text()),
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
    <section aria-label="The Walker Company" className="relative h-[100svh] min-h-[560px] lg:h-[100svh] overflow-hidden bg-[#0a1226]">
      <video ref={bgRef} aria-hidden className="absolute inset-0 hidden h-full w-full scale-110 object-cover blur-2xl lg:block" autoPlay muted loop playsInline preload="auto" />
      <video ref={videoRef} className="absolute inset-0 h-full w-full object-cover lg:object-contain" autoPlay muted loop playsInline preload="auto" />
      <div aria-hidden className="absolute bottom-[5%] left-[6%] font-serif text-[clamp(13px,2vw,20px)] tracking-[0.38em] text-[#ede5d8] rounded-full bg-black/45 px-4 py-2 backdrop-blur">THE WALKER COMPANY</div>
    </section>
  );
}
