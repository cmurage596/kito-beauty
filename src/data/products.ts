export interface Product {
  id: string;
  name: string;
  brand: string;
  /** Whole units of site.currency (KES). */
  price: number;
  /** Whole units of site.currency; set when the product is on sale. */
  originalPrice?: number;
  /**
   * Self-hosted photo of the real product, e.g. "/images/products/cerave-hydrating-cleanser.webp"
   * (a file under public/). Leave it out until the stock has been photographed: ProductImage then
   * shows a designed placeholder. Never point it at another brand's pack shot or a stock photo.
   */
  image?: string;
  category: string;
  skinConcern: string[];
  description: string;
  ingredients?: string;
  usage?: string;
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  isOnSale?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  description: string;
  productCount: number;
}

export function brandSlug(brandName: string): string {
  return brandName.toLowerCase().replace(/\s+/g, '-');
}

const brandList = [
  { id: "cerave", name: "CeraVe", description: "Ceramide care for the skin barrier" },
  { id: "garnier", name: "Garnier", description: "Everyday skincare" },
  { id: "nivea", name: "Nivea", description: "Classic moisturising care" },
  { id: "la-roche-posay", name: "La Roche-Posay", description: "Care for sensitive skin" },
  { id: "neutrogena", name: "Neutrogena", description: "Hydration and clear-skin care" },
  { id: "the-ordinary", name: "The Ordinary", description: "Targeted single-ingredient formulas" },
  { id: "simple", name: "Simple", description: "Gentle basics for sensitive skin" },
  { id: "cetaphil", name: "Cetaphil", description: "Gentle skincare for sensitive skin" },
];

export const skinConcerns = [
  { id: "acne", name: "Acne & Blemishes", icon: "🔴", description: "For breakout-prone skin" },
  { id: "dryness", name: "Dryness & Dehydration", icon: "💧", description: "For skin that feels tight or dry" },
  { id: "sensitivity", name: "Sensitivity & Redness", icon: "🌸", description: "For skin that reacts easily" },
  { id: "aging", name: "Anti-Aging", icon: "✨", description: "For fine lines and firmness" },
  { id: "hyperpigmentation", name: "Dark Spots & Uneven Tone", icon: "🌟", description: "For dark spots and uneven tone" },
  { id: "oily", name: "Oily & Pores", icon: "🪷", description: "For shine and visible pores" },
];

const categoryList = [
  { id: "cleansers", name: "Cleansers" },
  { id: "moisturizers", name: "Moisturizers" },
  { id: "serums", name: "Serums & Treatments" },
  { id: "sunscreen", name: "Sunscreen & SPF" },
  { id: "masks", name: "Face Masks" },
  { id: "toners", name: "Toners & Essences" },
  { id: "eye-care", name: "Eye Care" },
  { id: "lip-care", name: "Lip Care" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Hydrating Facial Cleanser",
    brand: "CeraVe",
    price: 1270,
    category: "cleansers",
    skinConcern: ["dryness", "sensitivity"],
    description: "A gentle, hydrating cleanser that removes dirt and makeup while helping to restore the skin's protective barrier.",
    ingredients: "Aqua, Glycerin, Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid",
    usage: "Massage onto damp skin, then rinse. Use morning and evening.",
    inStock: true,
    isBestSeller: true,
  },
  {
    id: "2",
    name: "Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    price: 500,
    category: "serums",
    skinConcern: ["acne", "oily"],
    description: "A high-strength vitamin and mineral formula to reduce the appearance of blemishes and congestion.",
    ingredients: "Aqua, Niacinamide, Pentylene Glycol, Zinc PCA, Dimethyl Isosorbide",
    usage: "Apply a few drops to face AM and PM before heavier creams.",
    inStock: true,
    isBestSeller: true,
  },
  {
    id: "3",
    name: "Effaclar Duo+ Moisturiser",
    brand: "La Roche-Posay",
    price: 1570,
    originalPrice: 1870,
    category: "moisturizers",
    skinConcern: ["acne", "oily"],
    description: "Triple-action moisturizer that targets blemishes, marks, and blackheads.",
    inStock: true,
    isOnSale: true,
  },
  {
    id: "4",
    name: "Micellar Cleansing Water",
    brand: "Garnier",
    price: 760,
    category: "cleansers",
    skinConcern: ["sensitivity", "dryness"],
    description: "All-in-1 cleanser and makeup remover that's gentle on skin.",
    inStock: true,
  },
  {
    id: "5",
    name: "Hydro Boost Water Gel",
    brand: "Neutrogena",
    price: 1440,
    category: "moisturizers",
    skinConcern: ["dryness"],
    description: "Oil-free water gel moisturizer with hyaluronic acid for 48-hour hydration.",
    inStock: true,
    isNew: true,
  },
  {
    id: "6",
    name: "Gentle Skin Cleanser",
    brand: "Cetaphil",
    price: 1060,
    category: "cleansers",
    skinConcern: ["sensitivity", "dryness"],
    description: "Mild, soap-free cleanser ideal for sensitive skin.",
    inStock: true,
    isBestSeller: true,
  },
  {
    id: "7",
    name: "Hyaluronic Acid 2% + B5",
    brand: "The Ordinary",
    price: 580,
    category: "serums",
    skinConcern: ["dryness", "aging"],
    description: "Multi-depth hydration serum with low, medium, and high molecular weight HA.",
    inStock: true,
  },
  {
    id: "8",
    name: "Creme Soft Moisturiser",
    brand: "Nivea",
    price: 590,
    category: "moisturizers",
    skinConcern: ["dryness"],
    description: "Rich moisturizing cream with almond oil and vitamin E.",
    inStock: true,
  },
  {
    id: "9",
    name: "Kind to Skin Hydrating Light Moisturiser",
    brand: "Simple",
    price: 680,
    category: "moisturizers",
    skinConcern: ["sensitivity"],
    description: "Lightweight moisturizer with no artificial perfume or color.",
    inStock: true,
  },
  {
    id: "10",
    name: "Anthelios UVMune 400 SPF50+",
    brand: "La Roche-Posay",
    price: 1690,
    category: "sunscreen",
    skinConcern: ["aging", "hyperpigmentation"],
    description: "Ultra-protection fluid with breakthrough UVA filter technology.",
    inStock: true,
    isNew: true,
    isBestSeller: true,
  },
  {
    id: "11",
    name: "Alpha Arbutin 2% + HA",
    brand: "The Ordinary",
    price: 760,
    category: "serums",
    skinConcern: ["hyperpigmentation"],
    description: "Reduces the appearance of spots and hyperpigmentation.",
    inStock: true,
  },
  {
    id: "12",
    name: "PM Facial Moisturizing Lotion",
    brand: "CeraVe",
    price: 1360,
    category: "moisturizers",
    skinConcern: ["dryness", "sensitivity"],
    description: "Lightweight night moisturizer with niacinamide and essential ceramides.",
    inStock: true,
  },
];

// Counts are derived from the catalogue so they always match what the shop shows.
export const brands: Brand[] = brandList.map((b) => ({
  ...b,
  productCount: products.filter((p) => brandSlug(p.brand) === b.id).length,
}));

export const categories = categoryList.map((c) => ({
  ...c,
  count: products.filter((p) => p.category === c.id).length,
}));

export type DeliveryOptionId = "cbd" | "mtaani";

export interface DeliveryOption {
  id: DeliveryOptionId;
  name: string;
  summary: string;
  /** What the customer tells us so we can deliver. */
  detailLabel: string;
  detailPlaceholder: string;
  /** Whole KES, or null when the fee is confirmed on WhatsApp. */
  fee: number | null;
}

export const deliveryOptions: DeliveryOption[] = [
  {
    id: "cbd",
    name: "Free delivery in Nairobi CBD",
    summary: "We bring your order to you anywhere within Nairobi CBD, free of charge.",
    detailLabel: "Building or street in the CBD",
    detailPlaceholder: "e.g. Kimathi Street, Kenya Cinema Plaza",
    fee: 0,
  },
  {
    id: "mtaani",
    name: "Pickup Mtaani agent",
    summary: "Collect from the Pickup Mtaani agent nearest you, anywhere in Kenya. The agent fee is confirmed on WhatsApp.",
    detailLabel: "Your nearest Pickup Mtaani agent or area",
    detailPlaceholder: "e.g. Pickup Mtaani Rongai, Tumaini",
    fee: null,
  },
];
