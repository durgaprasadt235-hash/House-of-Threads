import type { Metadata } from "next";

import { InfoPage } from "@/components/site/info-page";

export const metadata: Metadata = { title: "Cookie Policy", description: "How The Outfit Co uses cookies and similar technologies." };

export default function CookiesPage() {
  return (
    <InfoPage
      intro="We use a small number of cookies to keep the site working and to understand how it's used."
      sections={[
    { heading: "Essential cookies", body: <><p>These keep core features working, such as your shopping bag, wishlist and security. The site can't work properly without them.</p></> },
    { heading: "Analytics", body: <><p>We may use privacy-friendly analytics to see which pages are popular and where the site can improve. This data is aggregated and isn't used to identify you.</p></> },
    { heading: "Managing cookies", body: <><p>You can block or delete cookies in your browser settings. Blocking essential cookies may stop parts of the site from working.</p></> }
      ]}
      title="Cookie Policy" updated="December 21, 2026"
    />
  );
}
