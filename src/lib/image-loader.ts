"use client";

/** Serves the resized copies made by scripts/build-images.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const prebuilt = /^\/(images|assets)\/.+\.(png|jpe?g|webp)$/i.test(src);
  if (process.env.NODE_ENV !== "production" || !prebuilt) return src;
  return `/_img/${width}${src}.webp`;
}
