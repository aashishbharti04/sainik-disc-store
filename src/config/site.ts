export type NavItem = { title: string; href: string };

export const siteConfig = {
  name: "Sainik Disc Store",
  shortName: "Sainik Disc",
  description:
    "A modern CD & DVD store and inventory system — browse the catalog, place online orders, and manage everything from one fast, accessible dashboard.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  author: "Aashish Bharti",
  email: "aashish@marketdoctorsonline.com",
  repository: "https://github.com/aashishbharti04/sainik-disc-store",
  keywords: [
    "CD store",
    "DVD store",
    "disc inventory",
    "movie catalog",
    "online orders",
    "store management system",
    "Next.js",
  ],
  social: {
    github: "https://github.com/aashishbharti04",
    linkedin: "https://in.linkedin.com/in/aashana1012",
    youtube: "https://www.youtube.com/@CodeWithAsur",
    instagram: "https://www.instagram.com/asurwave1012?igsh=ZDBlY2NtczJ5cmMw",
  },
} as const;

export const mainNav: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "CDs", href: "/cds" },
  { title: "DVDs", href: "/dvds" },
  { title: "Orders", href: "/orders" },
  { title: "Careers", href: "/careers" },
];
