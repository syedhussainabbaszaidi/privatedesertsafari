import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { PolicyTemplate } from "@/components/templates/PolicyTemplate";

export const metadata: Metadata = buildPageMetadata({
  path: "/terms-and-conditions/",
  title: "Terms & Conditions | Private Desert Safari Dubai",
  description:
    "Important terms and conditions for enquiries, quotations, and bookings with Private Desert Safari in Dubai.",
});

export default function TermsPage() {
  return (
    <PolicyTemplate
      title="Terms & Conditions"
      subtitle="Important information for enquiries, quotations, and bookings with Private Desert Safari."
      path="/terms-and-conditions/"
      sections={[
        {
          heading: "Quotes and availability",
          body: "Prices, inclusions, schedules, and availability can change until confirmed in writing. A quotation identifies the selected service, date, guest count, pickup arrangement, currency, price basis, and any exclusions.",
        },
        {
          heading: "Customer responsibilities",
          body: "Provide accurate guest and contact details, arrive at the confirmed pickup point on time, follow supplier instructions, and disclose relevant accessibility or medical requirements before booking.",
        },
        {
          heading: "Third-party experiences",
          body: "Some attraction tickets, cruises, transport, venues, and adventure activities are supplied or operated by third parties. Their operating rules, eligibility requirements, and venue terms may apply.",
        },
        {
          heading: "Payments",
          body: "Use only the payment method and recipient details provided in your written booking confirmation or official company payment instructions. Confirm the currency, total amount, payment deadline, and receipt before paying. Do not send card PINs, passwords, or one-time security codes by chat.",
        },
        {
          heading: "Changes",
          body: "Any change to date, guest count, itinerary, or pickup location is subject to availability and written confirmation. Ask our team to confirm all details before payment.",
        },
      ]}
    />
  );
}
