import type { Metadata } from "next";
import Link from "next/link";

import { InfoPage } from "@/components/site/info-page";

export const metadata: Metadata = { title: "About", description: "The Outfit Co is the home of Elphino and The Walker Company: expressive graphic wear and clean, classic essentials." };

export default function AboutPage() {
  return (
    <InfoPage
      intro="One house. Two identities. Endless expression."
      sections={[
    { heading: "The Outfit Co", body: <><p>The Outfit Co brings together two distinct brands under one roof, so you can move between bold self-expression and everyday polish without changing stores.</p></> },
    { heading: "Elphino", body: <><p>Creative. Expressive. Fearless. Elphino turns places, states and stories into wearable art: printed and embroidered tees, polos and hoodies in premium cotton. Explore the <Link href="/elphino/collections">collections</Link> and <Link href="/elphino/designer-themes">theme concepts</Link>.</p></> },
    { heading: "The Walker Company", body: <><p>Clean. Classic. Confident. The Walker Company is plain, well-cut formals and essentials: shirts, polo t-shirts, t-shirts, pants, trousers and blazers. Visit <Link href="/walker">The Walker Company</Link>.</p></> }
      ]}
      title="About The Outfit Co"
    />
  );
}
