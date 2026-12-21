"use client";

import { type FormEvent, useState } from "react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { IconMail, IconWhatsApp } from "@/components/ui/Icon";

const EXPERIENCE_OPTIONS = [
  "Private Desert Dinner (Tailored Quote)",
  "Romantic Desert Dinner for Two (Tailored Quote)",
  "Desert Proposal Dinner (Tailored Quote)",
  "VIP Desert Camp Dining (Tailored Quote)",
  "Desert BBQ Dinner (Tailored Quote)",
  "Stargazing Desert Dinner (Tailored Quote)",
  "Birthday / Anniversary Desert Dinner (Tailored Quote)",
  "Desert Wedding / Reception (Tailored Quote)",
  "Corporate Desert Event (Tailored Quote)",
  "Desert Gala Dinner (Tailored Quote)",
  "Evening Desert Safari (From AED 99)",
  "VIP Desert Safari Experience (From AED 169)",
  "Private Family Desert Safari 4x4 (From AED 680)",
  "Morning / Sunrise Desert Safari (From AED 139)",
  "Overnight Desert Safari (From AED 299)",
  "Hummer H2 Desert Safari (From AED 799)",
  "Can-Am Maverick X3 / Dune Buggy (From AED 490)",
  "Quad Bike / Raptor 700CC (From AED 140)",
  "Hot Air Balloon Dubai (From AED 980)",
  "Dubai Helicopter Skyline Tour (From AED 660)",
  "Dubai City Tour (From AED 99)",
  "Abu Dhabi City Tour (From AED 119)",
  "Hatta Mountain & Dam Tour (From AED 599)",
  "Fujairah East Coast Tour (From AED 630)",
  "Dubai Marina Dhow Cruise Dinner (From AED 119)",
  "Deira Creek Dhow Cruise Dinner (From AED 69)",
  "UAE Theme Park / Attraction Tickets (From AED 65)",
];

export function BookingForm() {
  const [experience, setExperience] = useState(EXPERIENCE_OPTIONS[0]);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function composeSummary() {
    return [
      "Hello Private Desert Safari, I would like to request a written proposal:",
      `• Experience: ${experience}`,
      date ? `• Preferred Date: ${date}` : null,
      guests ? `• Guests: ${guests}` : null,
      name ? `• Name: ${name}` : null,
      phone ? `• Phone/WhatsApp: ${phone}` : null,
      pickup ? `• Dubai Hotel / Area: ${pickup}` : null,
      notes ? `• Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const url = buildWhatsAppUrl(composeSummary());
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Enquiry: ${experience}`
  )}&body=${encodeURIComponent(composeSummary())}`;

  const inputClass =
    "mt-1.5 block w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-white px-4 py-3 text-[0.9375rem] text-ink placeholder:text-stone/60 focus:border-gold-700 focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="booking-experience"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
        >
          Experience *
        </label>
        <select
          id="booking-experience"
          required
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className={inputClass}
        >
          {EXPERIENCE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="booking-date"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Preferred Date *
          </label>
          <input
            id="booking-date"
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="booking-guests"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Number of Guests *
          </label>
          <input
            id="booking-guests"
            type="number"
            min={1}
            max={500}
            required
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="booking-name"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Full Name *
          </label>
          <input
            id="booking-name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="booking-phone"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="booking-phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+971 5X XXX XXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="booking-pickup"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
        >
          Dubai Hotel / Pickup Area (Optional)
        </label>
        <input
          id="booking-pickup"
          type="text"
          placeholder="e.g. Downtown Dubai, Palm Jumeirah, Marina"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor="booking-notes"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
        >
          Occasion, Dietary or Styling Notes (Optional)
        </label>
        <textarea
          id="booking-notes"
          rows={3}
          placeholder="Anniversary, proposal surprise, vegetarian menu, private 4x4 request..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <Button type="submit" variant="whatsapp" size="lg" className="flex-1">
          <IconWhatsApp size={17} />
          <span>Send Enquiry on WhatsApp</span>
        </Button>
        <Button href={mailtoHref} variant="secondary" size="lg">
          <IconMail size={16} />
          <span>Send via Email</span>
        </Button>
      </div>

      {submitted && (
        <p
          role="status"
          className="rounded-[var(--radius-sm)] border border-whatsapp/30 bg-whatsapp/10 px-4 py-3 text-sm text-ink"
        >
          WhatsApp opened with your enquiry details. If it did not launch
          automatically, use the Email button or message us directly on{" "}
          {SITE_CONFIG.contact.phoneDisplay}.
        </p>
      )}

      <p className="text-xs leading-relaxed text-stone">
        No online payment is charged here. Our Dubai team will confirm
        availability, exact price basis (per person or per vehicle), pickup
        details, and inclusions in a clear written quotation before you pay.
      </p>
    </form>
  );
}
