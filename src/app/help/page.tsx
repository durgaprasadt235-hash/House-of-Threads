import type { Metadata } from "next";
import Link from "next/link";

import { InfoPage } from "@/components/site/info-page";

export const metadata: Metadata = { title: "Help Center", description: "Answers to common questions about orders, sizing, shipping and returns for Elphino and The Walker Company." };

export default function HelpPage() {
  return (
    <InfoPage
      intro="Answers to the questions we hear most. If yours isn't here, our team is one message away."
      sections={[
    { heading: "Orders", body: <><p>Once your order is placed you'll receive a confirmation email with your order number. Keep it handy, since it's the quickest way for us to find your order.</p><p>Need to change or cancel? Contact us as soon as possible. We can update orders that haven't been shipped yet.</p></> },
    { heading: "Sizing", body: <><p>Elphino tees, polos and hoodies come in a regular fit from S to XXL. See the <Link href="/size-guide">size guide</Link> for chest and length measurements.</p></> },
    { heading: "Shipping", body: <><p>Standard shipping is free on orders over $75. Delivery times and rates are on our <Link href="/shipping">shipping page</Link>.</p></> },
    { heading: "Returns and exchanges", body: <><p>Unworn items with tags attached can be returned within 30 days of delivery. Read the full <Link href="/returns">returns policy</Link>.</p></> },
    { heading: "Virtual try-on", body: <><p>Our <Link href="/try-on">AI fitting room</Link> lets you preview Elphino pieces on your own photo. It's a free beta, so results are a visual guide rather than an exact fit.</p></> },
    { heading: "Care", body: <><p>Wash cotton pieces cold and inside out, and skip the tumble dryer to protect printed and embroidered artwork. Iron on the reverse side only.</p></> }
      ]}
      title="Help Center"
    />
  );
}
