import type { NextConfig } from "next";

import { IMAGE_WIDTHS } from "./src/lib/image-widths.mjs";

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    imageSizes: IMAGE_WIDTHS.slice(0, 1),
    deviceSizes: IMAGE_WIDTHS.slice(1),
  },
};

export default nextConfig;
