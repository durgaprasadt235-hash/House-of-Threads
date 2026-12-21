import type { Metadata } from "next";

import { InfoPage } from "@/components/site/info-page";

export const metadata: Metadata = { title: "Shipping", description: "Shipping options, delivery times and costs for The Outfit Co orders in the United States." };

export default function ShippingPage() {
  return (
    <InfoPage
      intro="We ship Elphino and The Walker Company orders across the United States."
      sections={[
    { heading: "Free standard shipping over $75", body: <><p>Orders of $75 or more ship free with standard delivery. A flat shipping rate, shown at checkout, applies to orders under $75.</p></> },
    { heading: "Processing time", body: <><p>Orders are prepared and handed to the carrier within 1–3 business days. Made-to-order and limited designs may take longer; when they do, the product page says so.</p></> },
    { heading: "Delivery time", body: <><p>Standard delivery usually arrives 3–7 business days after dispatch. You'll get a tracking link by email as soon as your order ships.</p></> },
    { heading: "Where we ship", body: <><p>We currently ship to addresses in the 50 US states. We don't yet ship internationally or to APO/FPO addresses.</p></> },
    { heading: "Lost or damaged parcels", body: <><p>If your tracking stalls or your parcel arrives damaged, contact us within 7 days of the expected delivery date and we'll make it right.</p></> }
      ]}
      title="Shipping Policy" updated="December 21, 2026"
    />
  );
}
