import type { CurrencyCode } from "@/lib/money";

// Single source of truth for business details shown across the site.
export const site = {
  name: "Annmed Surgicare Supplies",
  shortName: "Annmed",
  tagline: "Surgicare Supplies",
  phoneDisplay: "0715 913 075",
  phoneE164: "+254715913075",
  // Orders and chats go here (testing number: 0715 913 075, Kenya).
  // wa.me expects the number in international format without "+" or spaces.
  whatsappNumber: "254715913075",
  // Currency every price in src/data/products.ts is stored in.
  currency: "KES" as CurrencyCode,
  email: "hello@annmed.com",
  address: {
    line1: "Nairobi CBD",
    line2: "Nairobi, Kenya",
  },
  hours: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 4:00 PM"],
};
