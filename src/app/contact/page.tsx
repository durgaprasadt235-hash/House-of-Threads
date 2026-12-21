import type { Metadata } from "next";
import Link from "next/link";

import { InfoPage } from "@/components/site/info-page";
import { SUPPORT_EMAIL } from "@/data/site-info";

export const metadata: Metadata = { title: "Contact Us", description: "Contact The Outfit Co about orders, sizing, returns, wholesale or press." };

export default function ContactPage() {
  const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
  return (
    <InfoPage
      intro="Questions about an order, sizing or a design? Write to us and a real person will reply within one business day."
      sections={[
        { heading: "Customer care", body: <><p>Email {mail}. Include your order number if you have one, so we can help faster.</p><p>Many answers are already in our <Link href="/help">Help Center</Link>.</p></> },
        { heading: "Returns", body: <><p>To start a return, email {mail} with your order number and the items you&apos;re sending back. See the <Link href="/returns">returns policy</Link> for details.</p></> },
        { heading: "Wholesale, collaborations and press", body: <><p>For partnerships, stockists or press enquiries, email {mail} with &ldquo;Partnership&rdquo; or &ldquo;Press&rdquo; in the subject line.</p></> },
      ]}
      title="Contact Us"
    />
  );
}
