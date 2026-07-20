export type MenuCategory = "rice" | "yam" | "banku" | "seafood" | "grills";

export const CATEGORY_LABELS: Record<MenuCategory, string> = {
  rice: "Rice",
  yam: "Yam",
  banku: "Banku",
  seafood: "Seafood",
  grills: "Grills",
};

export interface Dish {
  /** Stable slug, used as a React key and anchor id. */
  slug: string;
  name: string;
  description: string;
  /** Numeric cedi price, or "market" when the price varies day to day. */
  price: number | "market";
  category: MenuCategory;
  /** Absolute remote URL on chopshopgh.com, or undefined for a text-only listing. */
  image?: string;
  section: "signature" | "trending" | "more";
}

const IMG = "https://chopshopgh.com/storage";

export const dishes: Dish[] = [
  // ---- Today's Signature ----
  {
    slug: "yam-smoked-salmon-garden-egg-stew",
    name: "Yam & Smoked Salmon Garden Egg Stew",
    description:
      "Boiled yam served with a smoky garden-egg stew, flaked smoked salmon folded in for depth.",
    price: 120,
    category: "seafood",
    image: `${IMG}/2025/10/CHOP-SHOP13798.png`,
    section: "signature",
  },
  {
    slug: "fried-rice-spicy-grilled-tilapia",
    name: "Fried Rice & Spicy Grilled Tilapia",
    description:
      "Vegetable fried rice paired with whole tilapia, char-grilled and dressed in our house pepper sauce.",
    price: 265,
    category: "seafood",
    image: `${IMG}/2025/09/CHOP-SHOP12560.png`,
    section: "signature",
  },
  {
    slug: "hot-oilless-okro-banku",
    name: "Hot Oilless Okro & Banku",
    description:
      "A lighter take on classic okro stew, slow-cooked without oil and served with soft fermented banku.",
    price: 120,
    category: "banku",
    image: `${IMG}/2025/10/CHOP-SHOP13781.png`,
    section: "signature",
  },
  {
    slug: "garifotor-plantain-grilled-chicken",
    name: "Garifotor Plantain & Grilled Chicken",
    description:
      "Toasted garifotor tossed with sweet plantain, finished with smoky charcoal-grilled chicken.",
    price: 110,
    category: "grills",
    image: `${IMG}/2025/10/GARIFOTOR-PLANTAIN-chop-shop.png`,
    section: "signature",
  },
  {
    slug: "yam-chicken-gravy",
    name: "Yam & Chicken Gravy",
    description:
      "Boiled yam with a rich, slow-simmered chicken gravy built on tomato, onion, and garden herbs.",
    price: 125,
    category: "yam",
    image: `${IMG}/2025/10/YAM-CHICKEN-GRAVY-chop-shop.png`,
    section: "signature",
  },
  {
    slug: "yam-chips-spicy-pork",
    name: "Yam Chips & Spicy Pork",
    description:
      "Crisp lattice-cut yam chips alongside tender pork chunks glazed in a fiery pepper marinade.",
    price: 120,
    category: "yam",
    image: `${IMG}/2025/10/YAM-CHIPS-AND-SPICY-PORK-chop-shop.png`,
    section: "signature",
  },

  // ---- Trending ----
  {
    slug: "steam-rice-goat-gravy",
    name: "Steam Rice & Goat Gravy",
    description:
      "Fluffy steamed rice under a deep, slow-braised goat meat gravy, spiced low and unhurried.",
    price: 140,
    category: "rice",
    image: `${IMG}/2024/03/CHOP-SHOP13790.jpg`,
    section: "trending",
  },
  {
    slug: "vegetable-rice-grilled-tilapia",
    name: "Vegetable Rice & Grilled Tilapia",
    description:
      "Lightly spiced vegetable rice served beside a whole char-grilled tilapia and fresh pepper relish.",
    price: 265,
    category: "seafood",
    image: `${IMG}/2024/03/CHOP-SHOP12720.jpg`,
    section: "trending",
  },
  {
    slug: "tolobeef-jollof-angwamo",
    name: "Tolobeef Jollof / Angwamo",
    description:
      "Our smoky party jollof plated with tolobeef or grilled angwamo cuts, Accra chop-bar style.",
    price: 100,
    category: "rice",
    image: `${IMG}/2025/10/CHOP-SHOP12617-scaled.jpg`,
    section: "trending",
  },
  {
    slug: "seafood-fried-rice",
    name: "Seafood Fried Rice",
    description:
      "Wok-tossed fried rice loaded with a generous catch of the day and crisp garden vegetables.",
    price: 180,
    category: "seafood",
    image: `${IMG}/2024/03/CHOP-SHOP12534-1.jpg`,
    section: "trending",
  },
  {
    slug: "jollof-pork",
    name: "Jollof & Pork",
    description:
      "Signature smoky jollof rice with grilled pork and sweet plantain on the side.",
    price: 120,
    category: "rice",
    image: `${IMG}/2024/03/CHOP-SHOP12670.jpg`,
    section: "trending",
  },
  {
    slug: "vegetable-rice-beef-sauce",
    name: "Vegetable Rice & Beef Sauce",
    description:
      "Garden vegetable rice finished with a robust beef sauce simmered with peppers and onion.",
    price: 135,
    category: "rice",
    image: `${IMG}/2024/03/CHOP-SHOP12653.jpg`,
    section: "trending",
  },
  {
    slug: "vegetable-rice-chicken-sauce",
    name: "Vegetable Rice & Chicken Sauce",
    description:
      "Garden vegetable rice with a light, aromatic chicken sauce and crisp fried chicken wings.",
    price: 125,
    category: "rice",
    image: `${IMG}/2024/03/CHOP-SHOP12662.jpg`,
    section: "trending",
  },

  // ---- More on the menu ----
  {
    slug: "yam-chips-spicy-chicken",
    name: "Yam Chips & Spicy Chicken",
    description:
      "Lattice-cut yam chips with chicken glazed in a bright, spicy pepper marinade.",
    price: "market",
    category: "yam",
    image: `${IMG}/2024/03/CHOP-SHOP13748.jpg`,
    section: "more",
  },
  {
    slug: "ghana-jollof-spicy-chicken-wings",
    name: "Ghana Jollof & Spicy Chicken Wings",
    description:
      "Traditional smoky jollof rice with a side of crackling, spice-rubbed chicken wings.",
    price: 110,
    category: "rice",
    image: `${IMG}/2024/03/CHOP-SHOP12467.jpg`,
    section: "more",
  },
  {
    slug: "grilled-chicken",
    name: "Grilled Chicken",
    description: "Charcoal-grilled chicken, marinated overnight and finished over an open flame.",
    price: "market",
    category: "grills",
    section: "more",
  },
  {
    slug: "ghana-jollof-spicy-tilapia",
    name: "Ghana Jollof & Spicy Tilapia",
    description: "Ghana jollof rice paired with whole grilled tilapia in a spicy pepper sauce.",
    price: "market",
    category: "seafood",
    section: "more",
  },
  {
    slug: "yam-chips-grilled-tilapia",
    name: "Yam Chips & Grilled Tilapia",
    description: "Crisp yam chips served with char-grilled tilapia and a bright pepper relish.",
    price: 130,
    category: "seafood",
    image: `${IMG}/2025/10/CHOP-SHOP12635-scaled.jpg`,
    section: "more",
  },
  {
    slug: "garifotor-grilled-tilapia-sweet-plantain",
    name: "Garifotor Grilled Tilapia & Sweet Plantain",
    description: "Toasted garifotor with char-grilled tilapia and caramelised sweet plantain.",
    price: 250,
    category: "seafood",
    section: "more",
  },
  {
    slug: "ghana-jollof-spicy-pork",
    name: "Ghana Jollof & Spicy Pork",
    description: "Smoky Ghana jollof rice with tender pork in a fiery pepper glaze.",
    price: "market",
    category: "rice",
    section: "more",
  },
  {
    slug: "yam-goat-gravy",
    name: "Yam & Goat Gravy",
    description: "Boiled yam with a rich, slow-braised goat meat gravy, deeply spiced.",
    price: "market",
    category: "yam",
    image: `${IMG}/2024/03/CHOP-SHOP13810.jpg`,
    section: "more",
  },
];

export const signatureDishes = dishes.filter((d) => d.section === "signature");
export const trendingDishes = dishes.filter((d) => d.section === "trending");
export const moreDishes = dishes.filter((d) => d.section === "more");

/**
 * Trending list for the home page. "Yam & Chicken Gravy" is a real trending
 * item too, but it's tagged `section: "signature"` above so it isn't
 * duplicated on the /menu page — splice it back in at its natural spot here.
 */
export const homeTrendingDishes: Dish[] = [
  trendingDishes[0],
  trendingDishes[1],
  dishes.find((d) => d.slug === "yam-chicken-gravy")!,
  ...trendingDishes.slice(2),
];

/** Every unique dish, signature first, for the full /menu listing. */
export const allDishes: Dish[] = [...signatureDishes, ...trendingDishes, ...moreDishes];

/** All 17 real photography assets, used for the marquee regardless of dish tagging. */
export const galleryImages: string[] = [
  `${IMG}/2025/10/CHOP-SHOP13798.png`,
  `${IMG}/2025/09/CHOP-SHOP12560.png`,
  `${IMG}/2025/10/CHOP-SHOP13781.png`,
  `${IMG}/2025/10/GARIFOTOR-PLANTAIN-chop-shop.png`,
  `${IMG}/2025/10/YAM-CHICKEN-GRAVY-chop-shop.png`,
  `${IMG}/2025/10/YAM-CHIPS-AND-SPICY-PORK-chop-shop.png`,
  `${IMG}/2024/03/CHOP-SHOP13748.jpg`,
  `${IMG}/2024/03/CHOP-SHOP12467.jpg`,
  `${IMG}/2024/03/CHOP-SHOP12662.jpg`,
  `${IMG}/2024/03/CHOP-SHOP12534-1.jpg`,
  `${IMG}/2024/03/CHOP-SHOP12720.jpg`,
  `${IMG}/2025/10/CHOP-SHOP12635-scaled.jpg`,
  `${IMG}/2025/10/CHOP-SHOP12617-scaled.jpg`,
  `${IMG}/2024/03/CHOP-SHOP13810.jpg`,
  `${IMG}/2024/03/CHOP-SHOP12653.jpg`,
  `${IMG}/2024/03/CHOP-SHOP12670.jpg`,
  `${IMG}/2024/03/CHOP-SHOP13790.jpg`,
];

export function formatPrice(price: number | "market"): string {
  return price === "market" ? "Market Price" : `\u20B5${price}`;
}
