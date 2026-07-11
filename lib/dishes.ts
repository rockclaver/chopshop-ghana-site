// Menu data for ChopShop Ghana. Prices are in Ghana cedis (₵); dishes without a
// listed price on the source menu are marked "MP" (market price) rather than
// inventing a number.

export type Category = "rice" | "yam" | "banku" | "seafood" | "grills";

export interface Dish {
  slug: string;
  name: string;
  description: string;
  /** Price in cedis, or null when the menu lists no fixed price. */
  price: number | null;
  image: string;
  category: Category;
  signature?: boolean;
  trending?: boolean;
}

export const CATEGORIES: { id: Category; label: string; title: string; blurb: string }[] = [
  {
    id: "rice",
    label: "Rice",
    title: "Rice & Jollof",
    blurb: "Jollof, fried and vegetable rice, done the ChopShop way.",
  },
  {
    id: "yam",
    label: "Yam",
    title: "Yam",
    blurb: "Boiled yam and crisp yam chips with our house gravies.",
  },
  {
    id: "banku",
    label: "Banku",
    title: "Banku",
    blurb: "Hand-pounded banku with light, oilless stews.",
  },
  {
    id: "seafood",
    label: "Seafood",
    title: "Seafood & Grilled Fish",
    blurb: "Grilled tilapia and fresh catches, chargrilled to order.",
  },
  {
    id: "grills",
    label: "Grills",
    title: "Grills",
    blurb: "Smoky chicken and plantain straight off the grill.",
  },
];

const IMG = {
  yamSalmon: "https://chopshopgh.com/storage/2025/10/CHOP-SHOP13798.png",
  friedRiceTilapia: "https://chopshopgh.com/storage/2025/09/CHOP-SHOP12560.png",
  okroBanku: "https://chopshopgh.com/storage/2025/10/CHOP-SHOP13781.png",
  garifotorPlantain: "https://chopshopgh.com/storage/2025/10/GARIFOTOR-PLANTAIN-chop-shop.png",
  yamChickenGravy: "https://chopshopgh.com/storage/2025/10/YAM-CHICKEN-GRAVY-chop-shop.png",
  yamChipsPork: "https://chopshopgh.com/storage/2025/10/YAM-CHIPS-AND-SPICY-PORK-chop-shop.png",
  g1: "https://chopshopgh.com/storage/2024/03/CHOP-SHOP13748.jpg",
  g2: "https://chopshopgh.com/storage/2024/03/CHOP-SHOP12467.jpg",
  g3: "https://chopshopgh.com/storage/2024/03/CHOP-SHOP12662.jpg",
  g4: "https://chopshopgh.com/storage/2024/03/CHOP-SHOP12534-1.jpg",
  g5: "https://chopshopgh.com/storage/2024/03/CHOP-SHOP12720.jpg",
  g6: "https://chopshopgh.com/storage/2025/10/CHOP-SHOP12635-scaled.jpg",
  g7: "https://chopshopgh.com/storage/2025/10/CHOP-SHOP12617-scaled.jpg",
  g8: "https://chopshopgh.com/storage/2024/03/CHOP-SHOP13810.jpg",
  g9: "https://chopshopgh.com/storage/2024/03/CHOP-SHOP12653.jpg",
  g10: "https://chopshopgh.com/storage/2024/03/CHOP-SHOP12670.jpg",
} as const;

export const DISHES: Dish[] = [
  // ---- Signature dishes ----
  {
    slug: "yam-smoked-salmon-garden-egg-stew",
    name: "Yam & Smoked Salmon Garden Egg Stew",
    description:
      "Boiled yam paired with a smoky garden-egg and salmon stew, simmered low for deep, layered flavor.",
    price: 120,
    image: IMG.yamSalmon,
    category: "yam",
    signature: true,
  },
  {
    slug: "fried-rice-spicy-grilled-tilapia",
    name: "Fried Rice & Spicy Grilled Tilapia",
    description:
      "Butter-fried rice alongside a whole tilapia, chargrilled and dressed in our house pepper marinade.",
    price: 265,
    image: IMG.friedRiceTilapia,
    category: "seafood",
    signature: true,
  },
  {
    slug: "hot-oilless-okro-banku",
    name: "Hot Oilless Okro & Banku",
    description:
      "Silky oilless okro stew ladled over hand-pounded banku — light, wholesome, and full of flavor.",
    price: 120,
    image: IMG.okroBanku,
    category: "banku",
    signature: true,
  },
  {
    slug: "garifotor-plantain-grilled-chicken",
    name: "Garifotor Plantain & Grilled Chicken",
    description:
      "Gari and beans tossed with ripe plantain and fresh vegetables, finished with smoky grilled chicken.",
    price: null,
    image: IMG.garifotorPlantain,
    category: "grills",
    signature: true,
  },
  {
    slug: "yam-chicken-gravy",
    name: "Yam & Chicken Gravy",
    description:
      "Fluffy boiled yam with a rich, slow-simmered chicken gravy spiced the ChopShop way.",
    price: 125,
    image: IMG.yamChickenGravy,
    category: "yam",
    signature: true,
    trending: true,
  },
  {
    slug: "yam-chips-spicy-pork",
    name: "Yam Chips & Spicy Pork",
    description:
      "Golden yam chips fried to a crisp, served with pork tossed in a fiery pepper glaze.",
    price: null,
    image: IMG.yamChipsPork,
    category: "yam",
    signature: true,
  },

  // ---- Trending (priced) ----
  {
    slug: "steam-rice-goat-gravy",
    name: "Steam Rice & Goat Gravy",
    description:
      "Steamed rice with tender goat meat braised in a deeply spiced tomato gravy.",
    price: 140,
    image: IMG.g1,
    category: "rice",
    trending: true,
  },
  {
    slug: "vegetable-rice-grilled-tilapia",
    name: "Vegetable Rice & Grilled Tilapia",
    description:
      "Vegetable-studded rice with a whole grilled tilapia, char-kissed and peppered.",
    price: 265,
    image: IMG.g2,
    category: "seafood",
    trending: true,
  },
  {
    slug: "tolobeef-jollof-angwamo",
    name: "Tolobeef Jollof / Angwamo",
    description:
      "Smoky party jollof loaded with tender beef — the Ghanaian classic, done right.",
    price: 100,
    image: IMG.g3,
    category: "rice",
    trending: true,
  },
  {
    slug: "seafood-fried-rice",
    name: "Seafood Fried Rice",
    description: "Fried rice tossed with a generous medley of shrimp, calamari, and fish.",
    price: 180,
    image: IMG.g4,
    category: "seafood",
    trending: true,
  },
  {
    slug: "jollof-pork",
    name: "Jollof & Pork",
    description: "Signature smoky jollof rice with pork simmered in a bold pepper sauce.",
    price: 120,
    image: IMG.g5,
    category: "rice",
    trending: true,
  },
  {
    slug: "vegetable-rice-beef-sauce",
    name: "Vegetable Rice & Beef Sauce",
    description: "Vegetable rice finished with a rich, slow-cooked beef sauce.",
    price: 135,
    image: IMG.g6,
    category: "rice",
    trending: true,
  },
  {
    slug: "vegetable-rice-chicken-sauce",
    name: "Vegetable Rice & Chicken Sauce",
    description: "Vegetable rice paired with a comforting chicken sauce spiced just right.",
    price: 125,
    image: IMG.g7,
    category: "rice",
    trending: true,
  },

  // ---- More dishes ----
  {
    slug: "yam-chips-spicy-chicken",
    name: "Yam Chips & Spicy Chicken",
    description: "Crisp yam chips with juicy chicken tossed in our signature spicy glaze.",
    price: null,
    image: IMG.g8,
    category: "yam",
  },
  {
    slug: "ghana-jollof-spicy-chicken-wings",
    name: "Ghana Jollof & Spicy Chicken Wings",
    description: "Our smoky jollof rice with crispy wings tossed in a fiery pepper toss.",
    price: null,
    image: IMG.g9,
    category: "rice",
  },
  {
    slug: "grilled-chicken",
    name: "Grilled Chicken",
    description: "Marinated chicken, chargrilled to a smoky finish — simple, bold, and satisfying.",
    price: null,
    image: IMG.g10,
    category: "grills",
  },
  {
    slug: "ghana-jollof-spicy-tilapia",
    name: "Ghana Jollof & Spicy Tilapia",
    description: "Smoky jollof rice with a whole tilapia, grilled and finished in spicy pepper sauce.",
    price: null,
    image: IMG.g1,
    category: "seafood",
  },
  {
    slug: "yam-chips-grilled-tilapia",
    name: "Yam Chips & Grilled Tilapia",
    description: "Crisp-fried yam chips with a chargrilled tilapia, peppered and smoky.",
    price: null,
    image: IMG.g2,
    category: "yam",
  },
  {
    slug: "garifotor-grilled-tilapia-sweet-plantain",
    name: "Garifotor Grilled Tilapia & Sweet Plantain",
    description: "Gari and beans with sweet fried plantain, topped with smoky grilled tilapia.",
    price: null,
    image: IMG.g3,
    category: "grills",
  },
  {
    slug: "ghana-jollof-spicy-pork",
    name: "Ghana Jollof & Spicy Pork",
    description: "Our smoky jollof rice with pork tossed in a fiery pepper glaze.",
    price: null,
    image: IMG.g4,
    category: "rice",
  },
  {
    slug: "yam-goat-gravy",
    name: "Yam & Goat Gravy",
    description: "Boiled yam with tender goat meat in a deeply spiced, slow-simmered gravy.",
    price: null,
    image: IMG.g5,
    category: "yam",
  },
];

export function formatPrice(price: number | null): string {
  return price === null ? "MP" : `₵${price.toLocaleString("en-GH")}`;
}

export function getSignatureDishes(): Dish[] {
  return DISHES.filter((d) => d.signature);
}

export function getTrendingDishes(): Dish[] {
  return DISHES.filter((d) => d.trending);
}

export function getDishesByCategory(category: Category): Dish[] {
  return DISHES.filter((d) => d.category === category);
}

/** Unique food photos for the marquee, deduped by image URL. */
export function getMarqueeItems(): { image: string; name: string }[] {
  const seen = new Set<string>();
  const items: { image: string; name: string }[] = [];
  for (const dish of DISHES) {
    if (seen.has(dish.image)) continue;
    seen.add(dish.image);
    items.push({ image: dish.image, name: dish.name });
  }
  return items;
}
