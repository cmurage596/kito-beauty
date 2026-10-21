export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  skinConcern: string[];
  description: string;
  ingredients?: string;
  usage?: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  isOnSale?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  description: string;
  productCount: number;
}

export const brands: Brand[] = [
  { id: "cerave", name: "CeraVe", logo: "/brands/cerave.png", description: "Developed with dermatologists", productCount: 24 },
  { id: "garnier", name: "Garnier", logo: "/brands/garnier.png", description: "Natural beauty solutions", productCount: 32 },
  { id: "nivea", name: "Nivea", logo: "/brands/nivea.png", description: "Trusted skincare since 1911", productCount: 28 },
  { id: "la-roche-posay", name: "La Roche-Posay", logo: "/brands/lrp.png", description: "Dermatologist recommended", productCount: 36 },
  { id: "neutrogena", name: "Neutrogena", logo: "/brands/neutrogena.png", description: "The #1 dermatologist brand", productCount: 42 },
  { id: "the-ordinary", name: "The Ordinary", logo: "/brands/ordinary.png", description: "Clinical formulations with integrity", productCount: 56 },
  { id: "simple", name: "Simple", logo: "/brands/simple.png", description: "Kind to skin", productCount: 18 },
  { id: "cetaphil", name: "Cetaphil", logo: "/brands/cetaphil.png", description: "Gentle skincare for sensitive skin", productCount: 22 },
];

export const skinConcerns = [
  { id: "acne", name: "Acne & Blemishes", icon: "🔴", description: "Clear breakouts & prevent future ones" },
  { id: "dryness", name: "Dryness & Dehydration", icon: "💧", description: "Restore moisture & comfort" },
  { id: "sensitivity", name: "Sensitivity & Redness", icon: "🌸", description: "Calm & soothe irritated skin" },
  { id: "aging", name: "Anti-Aging", icon: "✨", description: "Reduce fine lines & wrinkles" },
  { id: "hyperpigmentation", name: "Dark Spots & Uneven Tone", icon: "🌟", description: "Brighten & even skin tone" },
  { id: "oily", name: "Oily & Pores", icon: "🪷", description: "Control shine & minimize pores" },
];

export const categories = [
  { id: "cleansers", name: "Cleansers", count: 45 },
  { id: "moisturizers", name: "Moisturizers", count: 52 },
  { id: "serums", name: "Serums & Treatments", count: 68 },
  { id: "sunscreen", name: "Sunscreen & SPF", count: 34 },
  { id: "masks", name: "Face Masks", count: 28 },
  { id: "toners", name: "Toners & Essences", count: 36 },
  { id: "eye-care", name: "Eye Care", count: 22 },
  { id: "lip-care", name: "Lip Care", count: 18 },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Hydrating Facial Cleanser",
    brand: "CeraVe",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
    category: "cleansers",
    skinConcern: ["dryness", "sensitivity"],
    description: "A gentle, hydrating cleanser that removes dirt and makeup while helping to restore the skin's protective barrier.",
    ingredients: "Aqua, Glycerin, Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid",
    usage: "Massage onto damp skin, then rinse. Use morning and evening.",
    rating: 4.8,
    reviewCount: 2847,
    inStock: true,
    isBestSeller: true,
  },
  {
    id: "2",
    name: "Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    price: 5.90,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
    category: "serums",
    skinConcern: ["acne", "oily"],
    description: "A high-strength vitamin and mineral formula to reduce the appearance of blemishes and congestion.",
    ingredients: "Aqua, Niacinamide, Pentylene Glycol, Zinc PCA, Dimethyl Isosorbide",
    usage: "Apply a few drops to face AM and PM before heavier creams.",
    rating: 4.6,
    reviewCount: 5234,
    inStock: true,
    isBestSeller: true,
  },
  {
    id: "3",
    name: "Effaclar Duo+ Moisturiser",
    brand: "La Roche-Posay",
    price: 18.50,
    originalPrice: 22.00,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&h=400&fit=crop",
    category: "moisturizers",
    skinConcern: ["acne", "oily"],
    description: "Triple-action moisturizer that targets blemishes, marks, and blackheads.",
    rating: 4.7,
    reviewCount: 1892,
    inStock: true,
    isOnSale: true,
  },
  {
    id: "4",
    name: "Micellar Cleansing Water",
    brand: "Garnier",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop",
    category: "cleansers",
    skinConcern: ["sensitivity", "dryness"],
    description: "All-in-1 cleanser and makeup remover that's gentle on skin.",
    rating: 4.5,
    reviewCount: 3421,
    inStock: true,
  },
  {
    id: "5",
    name: "Hydro Boost Water Gel",
    brand: "Neutrogena",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?w=400&h=400&fit=crop",
    category: "moisturizers",
    skinConcern: ["dryness"],
    description: "Oil-free water gel moisturizer with hyaluronic acid for 48-hour hydration.",
    rating: 4.4,
    reviewCount: 2156,
    inStock: true,
    isNew: true,
  },
  {
    id: "6",
    name: "Gentle Skin Cleanser",
    brand: "Cetaphil",
    price: 12.49,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop",
    category: "cleansers",
    skinConcern: ["sensitivity", "dryness"],
    description: "Mild, soap-free cleanser ideal for sensitive skin.",
    rating: 4.7,
    reviewCount: 4532,
    inStock: true,
    isBestSeller: true,
  },
  {
    id: "7",
    name: "Hyaluronic Acid 2% + B5",
    brand: "The Ordinary",
    price: 6.80,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=400&h=400&fit=crop",
    category: "serums",
    skinConcern: ["dryness", "aging"],
    description: "Multi-depth hydration serum with low, medium, and high molecular weight HA.",
    rating: 4.5,
    reviewCount: 3892,
    inStock: true,
  },
  {
    id: "8",
    name: "Creme Soft Moisturiser",
    brand: "Nivea",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400&h=400&fit=crop",
    category: "moisturizers",
    skinConcern: ["dryness"],
    description: "Rich moisturizing cream with almond oil and vitamin E.",
    rating: 4.3,
    reviewCount: 1876,
    inStock: true,
  },
  {
    id: "9",
    name: "Kind to Skin Hydrating Light Moisturiser",
    brand: "Simple",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=400&h=400&fit=crop",
    category: "moisturizers",
    skinConcern: ["sensitivity"],
    description: "Lightweight moisturizer with no artificial perfume or color.",
    rating: 4.4,
    reviewCount: 1234,
    inStock: true,
  },
  {
    id: "10",
    name: "Anthelios UVMune 400 SPF50+",
    brand: "La Roche-Posay",
    price: 19.90,
    image: "https://images.unsplash.com/photo-1556227834-09f1de7a7d14?w=400&h=400&fit=crop",
    category: "sunscreen",
    skinConcern: ["aging", "hyperpigmentation"],
    description: "Ultra-protection fluid with breakthrough UVA filter technology.",
    rating: 4.9,
    reviewCount: 2341,
    inStock: true,
    isNew: true,
    isBestSeller: true,
  },
  {
    id: "11",
    name: "Alpha Arbutin 2% + HA",
    brand: "The Ordinary",
    price: 8.90,
    image: "https://images.unsplash.com/photo-1600428877878-1a0ff561571c?w=400&h=400&fit=crop",
    category: "serums",
    skinConcern: ["hyperpigmentation"],
    description: "Reduces the appearance of spots and hyperpigmentation.",
    rating: 4.5,
    reviewCount: 2876,
    inStock: true,
  },
  {
    id: "12",
    name: "PM Facial Moisturizing Lotion",
    brand: "CeraVe",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=400&fit=crop",
    category: "moisturizers",
    skinConcern: ["dryness", "sensitivity"],
    description: "Lightweight night moisturizer with niacinamide and essential ceramides.",
    rating: 4.7,
    reviewCount: 3124,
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
