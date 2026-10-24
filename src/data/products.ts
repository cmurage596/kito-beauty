export interface Product {
  id: string;
  name: string;
  brand: string;
  /** Whole units of site.currency (KES). */
  price: number;
  /** Whole units of site.currency; set when the product is on sale. */
  originalPrice?: number;
  image: string;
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
  { id: "cerave", name: "CeraVe", description: "Developed with dermatologists" },
  { id: "garnier", name: "Garnier", description: "Natural beauty solutions" },
  { id: "nivea", name: "Nivea", description: "Trusted skincare since 1911" },
  { id: "la-roche-posay", name: "La Roche-Posay", description: "Dermatologist recommended" },
  { id: "neutrogena", name: "Neutrogena", description: "The #1 dermatologist brand" },
  { id: "the-ordinary", name: "The Ordinary", description: "Clinical formulations with integrity" },
  { id: "simple", name: "Simple", description: "Kind to skin" },
  { id: "cetaphil", name: "Cetaphil", description: "Gentle skincare for sensitive skin" },
];

export const skinConcerns = [
  { id: "acne", name: "Acne & Blemishes", icon: "🔴", description: "Clear breakouts & prevent future ones" },
  { id: "dryness", name: "Dryness & Dehydration", icon: "💧", description: "Restore moisture & comfort" },
  { id: "sensitivity", name: "Sensitivity & Redness", icon: "🌸", description: "Calm & soothe irritated skin" },
  { id: "aging", name: "Anti-Aging", icon: "✨", description: "Reduce fine lines & wrinkles" },
  { id: "hyperpigmentation", name: "Dark Spots & Uneven Tone", icon: "🌟", description: "Brighten & even skin tone" },
  { id: "oily", name: "Oily & Pores", icon: "🪷", description: "Control shine & minimize pores" },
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
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?w=400&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=400&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1556227834-09f1de7a7d14?w=400&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1600428877878-1a0ff561571c?w=400&h=400&fit=crop",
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
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=400&fit=crop",
    category: "moisturizers",
    skinConcern: ["dryness", "sensitivity"],
    description: "Lightweight night moisturizer with niacinamide and essential ceramides.",
    inStock: true,
  },
];

export const pickupLocations = [
  { id: "1", name: "Annmed Central Hub", address: "123 Healthcare Drive, Medical District", city: "Lagos", deliveryDays: "1-2" },
  { id: "2", name: "Annmed Victoria Island", address: "45 Adeola Odeku Street", city: "Lagos", deliveryDays: "1-2" },
  { id: "3", name: "Annmed Ikeja", address: "78 Allen Avenue", city: "Lagos", deliveryDays: "2-3" },
  { id: "4", name: "Annmed Lekki", address: "15 Admiralty Way, Lekki Phase 1", city: "Lagos", deliveryDays: "2-3" },
  { id: "5", name: "Annmed Abuja", address: "234 Wuse 2 District", city: "Abuja", deliveryDays: "3-4" },
  { id: "6", name: "Annmed Port Harcourt", address: "67 GRA Phase 2", city: "Port Harcourt", deliveryDays: "4-5" },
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

export const deliveryZones = [
  { zone: "Lagos Island & Victoria Island", days: "1-2 business days", cost: 130, freeAbove: 1300 },
  { zone: "Lagos Mainland (Ikeja, Surulere, Yaba)", days: "2-3 business days", cost: 170, freeAbove: 1700 },
  { zone: "Lagos Extended (Lekki, Ajah, Ikorodu)", days: "2-3 business days", cost: 210, freeAbove: 2100 },
  { zone: "Abuja", days: "3-4 business days", cost: 300, freeAbove: 2600 },
  { zone: "Port Harcourt, Ibadan, Benin", days: "4-5 business days", cost: 340, freeAbove: 3000 },
  { zone: "Other Major Cities", days: "5-7 business days", cost: 430, freeAbove: 3400 },
];
