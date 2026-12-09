// Shared between client components, the payment API and the page's structured data,
// so prices and FAQs shown to visitors, charged, and given to search engines never drift apart.

export const PRICES: Record<string, number> = {
  "30 minutes": 1640,
  "60 minutes": 3280,
};

export const FAQS = [
  {
    q: "What details do I need to share for a reading?",
    a: "Your full name, exact date and time of birth, place of birth, and the area of life you'd like guidance on. The more accurate your birth time, the more precise the reading.",
  },
  {
    q: "How is the consultation conducted?",
    a: "Online via Google Meet at your scheduled time. You'll receive the meeting link on WhatsApp once your slot is confirmed.",
  },
  {
    q: "In which language are sessions held?",
    a: "Hindi or English — your preference. Just let us know on WhatsApp when confirming your slot.",
  },
  {
    q: "What is your refund or reschedule policy?",
    a: "Refunds are available only if the booking is cancelled at least 1 hour before the consultation time. Reschedules are accommodated when possible.",
  },
  {
    q: "Will I receive a recording of the session?",
    a: "No, recordings are not provided. We recommend taking notes during your session and asking any follow-up questions live.",
  },
];

export const ABOUT_ANIKITA =
  "Anikita is a Vedic astrologer and numerologist with over five years of practice, trained under Astro Arun Pandit, and has given 500+ consultations on career, relationships, finances and life's crossroads.";

export type ServicePage = {
  slug: string;
  name: string;
  /** H1. */
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  covers: string[];
  forWhom: string[];
  needs: string;
  faqs: { q: string; a: string }[];
};

// Restates the homepage's Services, About, Process and FAQ copy; no new claims.
export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "vedic-astrology",
    name: "Vedic astrology consultation",
    title: "Vedic astrology consultation online",
    metaTitle: "Vedic Astrology Consultation Online",
    description:
      "One-to-one Vedic astrology consultation with Anikita on Google Meet: kundli analysis, dasha timing, career, marriage and finance guidance, in Hindi or English.",
    intro:
      "A detailed Vedic chart reading covering career, relationships, health and life timing, interpreted through classical Jyotish principles. Sessions are one-to-one with Anikita on Google Meet.",
    covers: [
      "Birth chart (kundli) analysis",
      "Planetary periods (dasha) and timing",
      "Career, marriage and finance guidance",
      "Personalised remedies you can actually live with",
    ],
    forWhom: [
      "You're at a career crossroads: a job change, a business decision or a move",
      "You want clarity on marriage or a relationship",
      "You're facing a financial decision and want to understand its timing",
      "You want a grounded reading of what the coming period holds",
    ],
    needs:
      "Your full name, exact date and time of birth, place of birth, and the area of life you'd like guidance on. The more accurate your birth time, the more precise the reading.",
    faqs: [
      {
        q: "What is a Vedic astrology (Jyotish) consultation?",
        a: "A reading of your birth chart (kundli), drawn from your exact date, time and place of birth, interpreted through classical Jyotish principles. It covers your planetary periods (dashas) and what they mean for career, relationships, health and finances.",
      },
    ],
  },
  {
    slug: "numerology",
    name: "Numerology consultation",
    title: "Numerology consultation online",
    metaTitle: "Numerology Consultation & Name Correction",
    description:
      "One-to-one numerology consultation with Anikita on Google Meet: life path and destiny numbers, name compatibility, lucky numbers and name-correction advice.",
    intro:
      "Decode the patterns in your name and birth date to understand your strengths, your life path and the energies shaping your decisions. Sessions are one-to-one with Anikita on Google Meet.",
    covers: [
      "Life path and destiny number",
      "Name compatibility analysis",
      "Lucky numbers, dates and colours",
      "Name-correction suggestions",
    ],
    forWhom: [
      "You're choosing or changing a name, for yourself, a child or a business",
      "You want to understand your strengths and life path",
      "You'd like favourable numbers and dates for an important decision",
    ],
    needs:
      "Your full name, exact date and time of birth, place of birth, and the area of life you'd like guidance on.",
    faqs: [
      {
        q: "What does a numerology reading look at?",
        a: "Your name and date of birth: your life path and destiny numbers, how your name's numbers work together, and your lucky numbers, dates and colours. If a name change could help, you'll get name-correction suggestions.",
      },
    ],
  },
];

export function getServicePage(slug: string) {
  return SERVICE_PAGES.find((p) => p.slug === slug);
}
