import type { Metadata } from "next";
import PuzzleDemo from "./puzzle-demo";

export const metadata: Metadata = {
  title: "Elphino Puzzle Collection",
  description: "Every Elphino piece carries a hidden puzzle. Scan, collect all 8, and get featured in our weekly Fashion Journey.",
};

export default function Page() {
  return <PuzzleDemo />;
}
