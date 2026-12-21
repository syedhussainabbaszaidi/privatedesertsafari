import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PolicyTemplate } from "@/components/templates/PolicyTemplate";

export const metadata: Metadata = buildPageMetadata({
  path: "/cancellation-refund-policy/",
  title: "Cancellation & Refund Policy | Private Desert Safari Dubai",
  description:
    "Cancellation, amendment, and refund terms for Private Desert Safari bookings in Dubai, UAE.",
});

export default function CancellationPolicyPage() {
  return (
    <PolicyTemplate
      title="Cancellation & Refund Policy"
      subtitle="Cancellation, amendment, and refund terms for Private Desert Safari bookings."
      path="/cancellation-refund-policy/"
      sections={[
        {
          heading: "Before payment",
          body: "Ask for the cancellation deadline, amendment rules, refund eligibility, and any supplier fees for the exact experience or ticket. These conditions can differ by venue, experience, and supplier.",
        },
        {
          heading: "After booking",
          body: "Your booking confirmation or written quotation states the applicable cancellation and refund conditions. If the confirmation does not include them, contact us for written clarification before relying on a cancellation or refund entitlement.",
        },
        {
          heading: "Customer cancellations",
          body: "Send cancellation or amendment requests to our team in writing using our official contact details. The time the request is received and the supplier's conditions affect eligibility.",
        },
        {
          heading: "Supplier changes or cancellations",
          body: "If a supplier changes or cancels an experience (for example due to weather or operational safety), contact our team for the rescheduling or refund options available under that supplier's terms.",
        },
        {
          heading: "Refund processing",
          body: "Where a refund is approved, the method and processing timeframe will be confirmed in writing. Bank or payment-provider processing times may vary.",
        },
      ]}
    />
  );
}
