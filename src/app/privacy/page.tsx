import type { Metadata } from "next";

import { InfoPage } from "@/components/site/info-page";

export const metadata: Metadata = { title: "Privacy Policy", description: "How The Outfit Co collects, uses and protects your personal information." };

export default function PrivacyPage() {
  return (
    <InfoPage
      intro="Your privacy matters to us. This policy explains what we collect, why we collect it and the choices you have."
      sections={[
    { heading: "Information we collect", body: <><p>When you order or contact us we collect your name, email, shipping address, phone number and order details. Payments are handled by our payment provider; we never see or store your full card number. We also collect basic device and usage data, such as pages viewed and browser type, to keep the site working well.</p></> },
    { heading: "Photos for virtual try-on", body: <><p>If you use the virtual try-on, the photo you upload is processed only to create your preview. We don't use it for advertising or sell it.</p></> },
    { heading: "How we use your information", body: <><p>We use your information to process and deliver orders, provide customer support, prevent fraud, improve the site and, if you opt in, send you news about collections and rewards. You can unsubscribe from marketing emails at any time.</p></> },
    { heading: "Sharing", body: <><p>We share information only with service providers who help us run the store, such as hosting, payments, shipping carriers and email, and only as needed to provide their service. We don't sell your personal information.</p></> },
    { heading: "Your rights", body: <><p>You can ask us to access, correct or delete your personal information, or to stop marketing to you. Depending on where you live, including California, you may have additional rights. Email us and we'll respond within 30 days.</p></> },
    { heading: "Security and retention", body: <><p>We use reasonable safeguards to protect your information and keep it only as long as needed for the purposes above or as required by law.</p></> },
    { heading: "Children", body: <><p>Our site isn't directed to children under 13, and we don't knowingly collect their information.</p></> }
      ]}
      title="Privacy Policy" updated="December 21, 2026"
    />
  );
}
