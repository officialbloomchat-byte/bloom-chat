export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Bloom Chat",
  tagline: "Where Genuine Sparks Turn Into Real Conversations",
  description:
    "Bloom Chat is a modern, safety-first dating and meaningful conversation platform designed for authentic connections, verified profiles, and private chat.",
  domain: "https://bloomchat.app",
  establishedYear: 2026,
  legalEntity: "Bloom Chat Technologies Pvt. Ltd.",
  copyrightNotice:
    "© 2026 Bloom Chat Technologies Pvt. Ltd. All Rights Reserved.",
  engineering: {
    lead: "Amit Sharma",
    contributor: "Shivam Rajput",
  },
  address: {
    line1: "Suite 408, Merlot Tower, Horizon Business Park",
    line2: "Cyber Hub Road, DLF Phase 2",
    city: "Gurugram",
    state: "Haryana",
    postalCode: "122002",
    country: "India",
    formatted:
      "Suite 408, Merlot Tower, Horizon Business Park, DLF Phase 2, Gurugram, Haryana 122002, India",
  },
  contact: {
    generalEmail: "hello@bloomchat.app",
    supportEmail: "support@bloomchat.app",
    legalEmail: "legal@bloomchat.app",
    privacyEmail: "privacy@bloomchat.app",
    grievanceOfficer: "Aarav Mehta (Grievance & Trust Officer)",
    phone: "+91 (124) 480-9210",
    hours: "Monday – Saturday, 9:30 AM – 7:00 PM IST",
  },
  primaryNav: [
    { label: "Home", href: "/#home" },
    { label: "About Us", href: "/#about" },
    { label: "Contact", href: "/#contact" },
    { label: "License", href: "/#license" },
  ] satisfies NavLink[],
  legalNav: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ] satisfies NavLink[],
} as const;
