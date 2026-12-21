import type { Metadata } from "next";
import Link from "next/link";

import { InfoPage } from "@/components/site/info-page";

export const metadata: Metadata = { title: "Terms & Conditions", description: "The terms that apply when you browse or buy from The Outfit Co, Elphino and The Walker Company." };

export default function TermsPage() {
  return (
    <InfoPage
      intro="These terms apply when you use theoutfitco.online or buy from The Outfit Co, including our Elphino and The Walker Company brands."
      sections={[
    { heading: "Who we are", body: <><p>This website is operated by The Outfit Co ("we", "us"). Elphino and The Walker Company are brands of The Outfit Co.</p></> },
    { heading: "Products and pricing", body: <><p>We do our best to show colours, artwork and measurements accurately, but screens vary and small differences can occur. Prices are listed in US dollars and may change without notice. If a product is listed at an incorrect price, we may cancel the order and refund you in full.</p></> },
    { heading: "Orders", body: <><p>Placing an order is an offer to buy. A contract is formed when we confirm dispatch. We may refuse or cancel an order, for example if an item is out of stock or we suspect fraud, and we'll refund any payment taken.</p></> },
    { heading: "Shipping and returns", body: <><p>Delivery and returns are covered by our <Link href="/shipping">Shipping Policy</Link> and <Link href="/returns">Returns &amp; Refunds</Link> policy, which form part of these terms.</p></> },
    { heading: "Intellectual property", body: <><p>All designs, artwork, photography, logos and text on this site belong to The Outfit Co or its licensors. You may not copy, reproduce or sell them without written permission.</p></> },
    { heading: "Virtual try-on", body: <><p>Images you upload to the virtual try-on are used only to generate your preview. Previews are illustrative and do not guarantee fit or appearance.</p></> },
    { heading: "Limitation of liability", body: <><p>To the extent permitted by law, our liability for any order is limited to the amount you paid for it. Nothing in these terms limits rights you have under consumer protection law.</p></> },
    { heading: "Changes", body: <><p>We may update these terms from time to time. The version published on this page at the time of your order applies.</p></> }
      ]}
      title="Terms & Conditions" updated="December 21, 2026"
    />
  );
}
