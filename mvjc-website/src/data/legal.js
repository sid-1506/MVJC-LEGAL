// Legal pages (brief, sections 6 and 9). The brief asks for these to be drafted by an advocate.
// Until the final text arrives each page shows that it is pending, plus the facts the site
// itself can state (what the forms collect and why). Replace `sections` with the final text.
// Plain JavaScript with no imports (the server and the build read it too).

export const LEGAL_PAGES = [
  {
    id: "privacy-policy",
    name: "Privacy Policy",
    description: "How MVJC handles the personal details sent through this website.",
    pending: true, // TODO: final privacy policy under the Digital Personal Data Protection Act, 2023, reviewed by an advocate
    sections: [
      {
        title: "What we collect",
        text: "Only the details you type into a form on this website: your name, phone number and, where the form asks for them, email address, city, type of business, the service you need, a preferred contact time or date and your message. We never ask for PAN, Aadhaar or documents through the website.",
      },
      {
        title: "Why we collect it",
        text: "To reply to your enquiry by phone, email or WhatsApp, as you agree to when you tick the consent box on the form.",
      },
      {
        title: "How long we keep it, and deletion",
        text: "The retention period and the way to ask for your details to be deleted will be set out here in the final policy. Until then, you can ask us to delete your details by calling or messaging us on the number on this website.",
      },
    ],
  },
  {
    id: "terms",
    name: "Terms of Use",
    description: "The terms for using the MVJC website.",
    pending: true, // TODO: final terms of use, reviewed by an advocate
    sections: [],
  },
  {
    id: "disclaimer",
    name: "Disclaimer",
    description: "MVJC's disclaimer: a consultancy, not a law firm.",
    pending: true, // TODO: final text, reviewed by an advocate (brief, section 9)
    usesDisclaimer: true, // shows the first-visit disclaimer and the footer disclaimer from src/config/site.js
    sections: [],
  },
  {
    id: "refund-policy",
    name: "Refund & Cancellation Policy",
    description: "MVJC's refund and cancellation policy.",
    pending: true, // TODO: final refund and cancellation policy, reviewed by an advocate
    sections: [],
  },
];

export const legalPath = (id) => `/${id}`;
