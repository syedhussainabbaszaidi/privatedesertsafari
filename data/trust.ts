/**
 * Verified trust proof & guest testimonials.
 *
 * IMPORTANT: Do NOT add invented ratings, review counts, or placeholder quotes.
 * Leave fields undefined / arrays empty until you have real verified data.
 * Any empty section hides cleanly without broken layout or placeholder text.
 *
 * See TODO.md for instructions on filling these fields.
 */

export interface TestimonialItem {
  id: string;
  quote: string;
  guestName: string;
  guestOrigin?: string;
  experience?: string;
  source?: string; // e.g. "Google Review", "TripAdvisor"
  date?: string;
}

export interface TrustProofData {
  googleReviewsUrl?: string;
  ratingScore?: string; // e.g. "4.9"
  reviewCount?: number; // e.g. 240
  yearsOperating?: number; // e.g. 8
  tourismPermitNumber?: string; // e.g. "DTCM Permit #..."
  testimonials: TestimonialItem[];
}

export const TRUST_DATA: TrustProofData = {
  googleReviewsUrl: undefined,
  ratingScore: undefined,
  reviewCount: undefined,
  yearsOperating: undefined,
  tourismPermitNumber: undefined,
  testimonials: [],
};
