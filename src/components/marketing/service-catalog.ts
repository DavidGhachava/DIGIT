import {
  BadgeCheck,
  Brush,
  Camera,
  Code2,
  Globe2,
  Laptop,
  Megaphone,
  Router,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ServiceCatalogItem = {
  title: string;
  summary: string;
  includes: string[];
  workerTypes: string[];
  price: string;
  icon: LucideIcon;
};

export const serviceCatalog: ServiceCatalogItem[] = [
  {
    title: "Computer & Office IT Support",
    summary: "PC, printer, Wi-Fi, software, and office device problems.",
    includes: ["PC won't turn on", "Printer issue", "Wi-Fi not working", "Software installation", "Slow computer"],
    workerTypes: ["IT support worker", "Office technician", "Network helper"],
    price: "from 30 GEL",
    icon: Laptop,
  },
  {
    title: "Website Development",
    summary: "New websites, landing pages, booking forms, menus, bug fixes, and small app builds.",
    includes: ["Business website", "Landing page", "Booking form", "Menu website", "App prototype or app feature"],
    workerTypes: ["Frontend developer", "Full-stack developer", "App developer"],
    price: "from 150 GEL",
    icon: Code2,
  },
  {
    title: "Website Maintenance",
    summary: "Quick edits and fixes for websites that already exist.",
    includes: ["Change text/images", "Fix broken buttons", "Update prices", "Mobile issues", "Domain or hosting fixes"],
    workerTypes: ["Website maintainer", "Frontend worker", "Hosting support"],
    price: "from 40 GEL",
    icon: Globe2,
  },
  {
    title: "UI/UX Design",
    summary: "Clean screens and prototypes before coding starts.",
    includes: ["Website design", "App screen design", "Old website redesign", "Dashboard design", "Clickable prototype"],
    workerTypes: ["UI designer", "UX designer", "Product designer"],
    price: "from 120 GEL",
    icon: Smartphone,
  },
  {
    title: "Graphic Design",
    summary: "Visual assets for restaurants, shops, and local brands.",
    includes: ["Logo", "Restaurant menu", "Poster", "Banner", "Business card", "Instagram post"],
    workerTypes: ["Graphic designer", "Brand designer", "Social designer"],
    price: "from 50 GEL",
    icon: Brush,
  },
  {
    title: "Social Media Content",
    summary: "Make a business profile look active and professional.",
    includes: ["Instagram setup", "Post designs", "Reels editing", "Captions", "Profile improvements", "Promotions"],
    workerTypes: ["Content creator", "Social media designer", "Reels editor"],
    price: "from 60 GEL",
    icon: Megaphone,
  },
  {
    title: "Digital Marketing Setup",
    summary: "Basic online visibility setup for local businesses.",
    includes: ["Google Maps profile", "Google Business setup", "Facebook/Instagram ads", "Basic SEO", "Online visibility"],
    workerTypes: ["Marketing specialist", "SEO helper", "Ads setup worker"],
    price: "from 80 GEL",
    icon: BadgeCheck,
  },
  {
    title: "Network & Wi-Fi Setup",
    summary: "Router, Wi-Fi, printer network, CCTV internet, and cable issues.",
    includes: ["Office Wi-Fi", "Router setup", "Printer network connection", "CCTV internet", "Cable/network issues"],
    workerTypes: ["Network technician", "IT support worker", "CCTV internet helper"],
    price: "from 50 GEL",
    icon: Router,
  },
  {
    title: "Security & Accounts",
    summary: "Recover, secure, and organize business accounts.",
    includes: ["Recover email/account access", "Company emails", "Password setup", "Security setup", "Backup configuration"],
    workerTypes: ["Account support", "Security helper", "Email admin"],
    price: "from 45 GEL",
    icon: ShieldCheck,
  },
  {
    title: "Photo & Video Editing",
    summary: "Fast visual edits for food, products, ads, and social media.",
    includes: ["Product photos", "Food edits", "Promo video", "YouTube thumbnail", "Short ad video"],
    workerTypes: ["Photo editor", "Video editor", "Content designer"],
    price: "from 35 GEL",
    icon: Camera,
  },
];
