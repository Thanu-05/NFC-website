/**
 * Single source of truth for what the Onxcard platform does TODAY versus what is
 * in development. The site never advertises a feature as available unless its
 * status here is "available". Review this file before launch.
 */
export type FeatureStatus = "available" | "in-development";

export type Feature = {
  id: string;
  title: string;
  description: string;
  status: FeatureStatus;
};

export const profileFeatures: Feature[] = [
  { id: "profile", title: "Professional profile", description: "A refined page that presents who you are and what you do.", status: "available" },
  { id: "photo", title: "Photo and introduction", description: "Lead with a face and a few considered words.", status: "available" },
  { id: "contact", title: "Contact information", description: "Phone, email and location, one tap from your visitor's address book.", status: "available" },
  { id: "social", title: "Social links", description: "Bring LinkedIn, Instagram and the rest of your presence together.", status: "available" },
  { id: "website", title: "Website and portfolio", description: "Point people directly to your best work.", status: "available" },
  { id: "services", title: "Professional services", description: "Describe what you offer, clearly and simply.", status: "available" },
  { id: "vcard", title: "Downloadable contact card", description: "Visitors save your details in a single step.", status: "available" },
  { id: "url", title: "Custom profile URL", description: "A clean, memorable link that belongs to you.", status: "available" },
  { id: "qr", title: "QR sharing", description: "Share from any screen, even without NFC.", status: "available" },
];

export const networkingFeatures: Feature[] = [
  { id: "exchange", title: "Consent-based contact exchange", description: "Visitors can choose to share their details with you in return.", status: "in-development" },
  { id: "organise", title: "Organised connections", description: "Keep incoming contacts in one considered place.", status: "in-development" },
  { id: "history", title: "Interaction history", description: "Remember where and when you met.", status: "in-development" },
  { id: "export", title: "Contact export", description: "Take your connections to the tools you already use.", status: "in-development" },
];

export const analyticsFeatures: Feature[] = [
  { id: "views", title: "Profile views", description: "See how often your profile is opened.", status: "in-development" },
  { id: "taps", title: "NFC and QR interactions", description: "Understand how people arrive at your profile.", status: "in-development" },
  { id: "links", title: "Link engagement", description: "Learn which links people explore.", status: "in-development" },
  { id: "saves", title: "Contact saves", description: "Know when your details are saved.", status: "in-development" },
];

export const businessFeatures: Feature[] = [
  { id: "branded", title: "Company-branded cards", description: "Cards designed around your visual identity.", status: "available" },
  { id: "employee", title: "Employee digital identities", description: "A consistent, professional profile for every team member.", status: "available" },
  { id: "central", title: "Centralised profile management", description: "Update team profiles from one place.", status: "in-development" },
  { id: "consistency", title: "Consistent company branding", description: "Every introduction reflects the same brand standard.", status: "available" },
  { id: "onboarding", title: "Team onboarding and management", description: "Add and offboard people with ease.", status: "in-development" },
  { id: "insights", title: "Business engagement insights", description: "Understand how your team connects.", status: "in-development" },
];
