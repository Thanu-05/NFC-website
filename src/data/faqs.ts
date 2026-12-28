export type FaqGroup = { title: string; items: { q: string; a: string }[] };

export const faqGroups: FaqGroup[] = [
  {
    title: "The basics",
    items: [
      { q: "What is Onxcard?", a: "Onxcard is a digital identity platform. Your Onxcard card shares a digital profile that presents your contact details, work and online presence in one place." },
      { q: "How does a Onxcard card work?", a: "Hold your card near a compatible smartphone. Your profile opens in the browser, with no app required for the person you are meeting." },
      { q: "Does the other person need an app?", a: "No. Your profile opens directly in their phone's browser." },
      { q: "Which phones are compatible?", a: "Most modern smartphones can read NFC. For phones that can't, every profile can also be shared by QR code." },
    ],
  },
  {
    title: "Your profile",
    items: [
      { q: "Can I update my profile after ordering?", a: "Yes. Your card links to your digital profile, so changes to your profile appear without replacing the card." },
      { q: "What can I include on my profile?", a: "Your photo, introduction, contact details, social links, website, portfolio and services." },
      { q: "Can I share my profile without the card?", a: "Yes. Share your custom profile link or QR code from any screen." },
    ],
  },
  {
    title: "Orders and business",
    items: [
      { q: "Where do you deliver?", a: "Onxcard currently serves Canada and Sri Lanka. See Shipping and Returns for details." },
      { q: "Do you offer team or company orders?", a: "Yes. Onxcard Business provides branded cards and consistent profiles for teams. Request a quote to get started." },
      { q: "Can I get a fully custom design?", a: "Yes. Onxcard Custom is a guided, bespoke design process for individuals and businesses." },
    ],
  },
];
