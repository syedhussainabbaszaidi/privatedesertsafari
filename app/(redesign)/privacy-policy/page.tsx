import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PolicyTemplate } from "@/components/templates/PolicyTemplate";

export const metadata: Metadata = buildPageMetadata({
  path: "/privacy-policy/",
  title: "Privacy Policy | Private Desert Safari Dubai",
  description:
    "How Private Desert Safari handles enquiries, booking information, and privacy in Dubai, UAE.",
});

export default function PrivacyPolicyPage() {
  return (
    <PolicyTemplate
      title="Privacy Policy"
      subtitle="How Private Desert Safari handles enquiries and booking information."
      path="/privacy-policy/"
      sections={[
        {
          heading: "Information we receive",
          body: "When you contact us or request a booking, you may share your name, contact details, travel dates, guest numbers, pickup location, and tour or dining preferences.",
        },
        {
          heading: "How we use it",
          body: "We use these details to respond to enquiries, check availability, prepare written quotations, coordinate requested services, and provide customer support.",
        },
        {
          heading: "Sharing",
          body: "We share only information needed to arrange a service with relevant activity, venue, transport, or ticket providers. We do not publish customer contact details.",
        },
        {
          heading: "Retention and requests",
          body: "We retain enquiry and booking information only as needed for service delivery, recordkeeping, and applicable legal obligations. To request access or correction, contact our Dubai team using the details below.",
        },
        {
          heading: "Cookies and analytics",
          body: "This website may use essential browser storage and third-party services when enabled. You can manage cookies through your browser settings.",
        },
      ]}
    />
  );
}
