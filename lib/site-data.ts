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
