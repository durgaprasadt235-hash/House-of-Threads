import type { Metadata } from "next";

import { InfoPage } from "@/components/site/info-page";

export const metadata: Metadata = { title: "Returns", description: "Return and refund policy for The Outfit Co: 30-day returns on unworn items." };

export default function ReturnsPage() {
  return (
    <InfoPage
      intro="If something isn't right, you have 30 days from delivery to send it back."
      sections={[
    { heading: "What can be returned", body: <><p>Items that are unworn, unwashed and have original tags attached can be returned within 30 days of delivery. For hygiene reasons, final-sale and personalised items can't be returned unless they arrive faulty.</p></> },
    { heading: "How to start a return", body: <><p>Email us with your order number and the items you'd like to return. We'll reply with return instructions and the address to send them to.</p></> },
    { heading: "Refunds", body: <><p>Once your return arrives and passes inspection, we refund the original payment method within 5–10 business days. Original shipping charges are not refundable unless the item was faulty or we made an error.</p></> },
    { heading: "Exchanges", body: <><p>Need a different size? Tell us when you start your return and we'll reserve the new size while stock lasts.</p></> },
    { heading: "Faulty or incorrect items", body: <><p>If an item arrives damaged, faulty or isn't what you ordered, contact us within 7 days with a photo and we'll cover the return and send a replacement or full refund.</p></> }
      ]}
      title="Returns & Refunds" updated="December 21, 2026"
    />
  );
}
