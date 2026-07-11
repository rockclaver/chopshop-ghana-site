export type Category = "Rice" | "Yam" | "Banku" | "Seafood" | "Grills";

export const CATEGORIES: Category[] = ["Rice", "Yam", "Banku", "Seafood", "Grills"];

export interface Dish {
  /** Stable slug, used for React keys and anchors. */
  slug: string;
  name: string;
  /** Price in Ghana cedis. Omitted when the source menu gives none — never invented. */
  price?: number;
  category: Category;
  description: string;
  image: string;
  signature?: boolean;
  trending?: boolean;
}

const IMG = "https://chopshopgh.com/storage";

/** Real ChopShop food photography, reused across dishes that share the same plate. */
const GENERIC_IMAGES = [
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

export const MENU: Dish[] = [
  // ---- Signature / hero dishes ----
  {
    slug: "yam-smoked-salmon-garden-egg-stew",
    name: "Yam & Smoked Salmon Garden Egg Stew",
    price: 120,
    category: "Seafood",
    description:
      "Boiled yam alongside a smoky garden egg stew layered with flaked smoked salmon — deep, slow-built flavor.",
    image: `${IMG}/2025/10/CHOP-SHOP13798.png`,
    signature: true,
  },
  {
    slug: "fried-rice-spicy-grilled-tilapia",
    name: "Fried Rice & Spicy Grilled Tilapia",
    price: 265,
    category: "Seafood",
    description:
      "Wok-tossed fried rice with a whole tilapia, char-grilled and dressed in our house pepper marinade.",
    image: `${IMG}/2025/09/CHOP-SHOP12560.png`,
    signature: true,
  },
  {
    slug: "hot-oilless-okro-banku",
    name: "Hot Oilless Okro & Banku",
    price: 120,
    category: "Banku",
    description:
      "A lighter take on the classic — silky okro stew without the oil slick, served hot with fermented banku.",
    image: `${IMG}/2025/10/CHOP-SHOP13781.png`,
    signature: true,
  },
  {
    slug: "garifotor-plantain-grilled-chicken",
    name: "Garifotor Plantain & Grilled Chicken",
    category: "Grills",
    description:
      "Grated cassava and plantain garifotor, paired with chicken grilled over open flame until char-kissed.",
    image: `${IMG}/2025/10/GARIFOTOR-PLANTAIN-chop-shop.png`,
    signature: true,
  },
  {
    slug: "yam-chicken-gravy",
    name: "Yam & Chicken Gravy",
    price: 125,
    category: "Yam",
    description:
      "Fluffy boiled yam with a rich, slow-simmered chicken gravy spiced the ChopShop way.",
    image: `${IMG}/2025/10/YAM-CHICKEN-GRAVY-chop-shop.png`,
    signature: true,
    trending: true,
  },
  {
    slug: "yam-chips-spicy-pork",
    name: "Yam Chips & Spicy Pork",
    category: "Yam",
    description:
      "Golden hand-cut yam chips beside pork simmered in a fiery pepper sauce — crisp meets heat.",
    image: `${IMG}/2025/10/YAM-CHIPS-AND-SPICY-PORK-chop-shop.png`,
    signature: true,
  },

  // ---- Trending menu ----
  {
    slug: "steam-rice-goat-gravy",
    name: "Steam Rice & Goat Gravy",
    price: 140,
    category: "Rice",
    description: "Steamed white rice with tender goat meat in a peppered, slow-cooked gravy.",
    image: GENERIC_IMAGES[0],
    trending: true,
  },
  {
    slug: "vegetable-rice-grilled-tilapia",
    name: "Vegetable Rice & Grilled Tilapia",
    price: 265,
    category: "Seafood",
    description: "Garden-vegetable rice paired with a whole grilled tilapia, smoky and bright.",
    image: GENERIC_IMAGES[1],
    trending: true,
  },
  {
    slug: "tolobeef-jollof-angwamo",
    name: "Tolobeef Jollof / Angwamo",
    price: 100,
    category: "Rice",
    description: "Smoky party jollof rice served with seasoned tolo beef — a ChopShop favorite.",
    image: GENERIC_IMAGES[2],
    trending: true,
  },
  {
    slug: "seafood-fried-rice",
    name: "Seafood Fried Rice",
    price: 180,
    category: "Seafood",
    description: "Fried rice loaded with a medley of fresh seafood, wok-seared and richly seasoned.",
    image: GENERIC_IMAGES[3],
    trending: true,
  },
  {
    slug: "jollof-pork",
    name: "Jollof & Pork",
    price: 120,
    category: "Rice",
    description: "Our signature smoky jollof rice with pork simmered in a bold pepper sauce.",
    image: GENERIC_IMAGES[4],
    trending: true,
  },
  {
    slug: "vegetable-rice-beef-sauce",
    name: "Vegetable Rice & Beef Sauce",
    price: 135,
    category: "Rice",
    description: "Lightly spiced vegetable rice with a hearty, slow-braised beef sauce.",
    image: GENERIC_IMAGES[5],
    trending: true,
  },
  {
    slug: "vegetable-rice-chicken-sauce",
    name: "Vegetable Rice & Chicken Sauce",
    price: 125,
    category: "Rice",
    description: "Vegetable rice finished with a comforting, well-spiced chicken sauce.",
    image: GENERIC_IMAGES[6],
    trending: true,
  },

  // ---- Other real dishes ----
  {
    slug: "yam-chips-spicy-chicken",
    name: "Yam Chips & Spicy Chicken",
    category: "Yam",
    description: "Crisp yam chips served beside chicken tossed in our fiery house pepper glaze.",
    image: GENERIC_IMAGES[7],
  },
  {
    slug: "ghana-jollof-spicy-chicken-wings",
    name: "Ghana Jollof & Spicy Chicken Wings",
    category: "Rice",
    description: "Classic smoky Ghana jollof with crackling wings finished in a spicy glaze.",
    image: GENERIC_IMAGES[8],
  },
  {
    slug: "grilled-chicken",
    name: "Grilled Chicken",
    category: "Grills",
    description: "Marinated chicken, char-grilled over open flame for a smoky, juicy finish.",
    image: GENERIC_IMAGES[9],
  },
  {
    slug: "ghana-jollof-spicy-tilapia",
    name: "Ghana Jollof & Spicy Tilapia",
    category: "Seafood",
    description: "Smoky Ghana jollof rice with a whole tilapia in a bright, spicy pepper sauce.",
    image: GENERIC_IMAGES[10],
  },
  {
    slug: "yam-chips-grilled-tilapia",
    name: "Yam Chips & Grilled Tilapia",
    category: "Yam",
    description: "Hand-cut yam chips paired with tilapia, grilled whole over open coals.",
    image: GENERIC_IMAGES[0],
  },
  {
    slug: "garifotor-grilled-tilapia-sweet-plantain",
    name: "Garifotor Grilled Tilapia & Sweet Plantain",
    category: "Grills",
    description: "Garifotor with grilled tilapia and caramelized sweet plantain on the side.",
    image: GENERIC_IMAGES[1],
  },
  {
    slug: "ghana-jollof-spicy-pork",
    name: "Ghana Jollof & Spicy Pork",
    category: "Rice",
    description: "Smoky Ghana jollof rice served with pork simmered in a bold pepper sauce.",
    image: GENERIC_IMAGES[2],
  },
  {
    slug: "yam-goat-gravy",
    name: "Yam & Goat Gravy",
    category: "Yam",
    description: "Boiled yam with tender goat meat in a rich, slow-simmered pepper gravy.",
    image: GENERIC_IMAGES[3],
  },
];

export const SIGNATURE_DISHES = MENU.filter((d) => d.signature);
export const TRENDING_DISHES = MENU.filter((d) => d.trending);

export function dishesByCategory(category: Category): Dish[] {
  return MENU.filter((d) => d.category === category);
}

/** All real ChopShop photography, de-duplicated for the marquee. */
export const GALLERY_IMAGES = Array.from(new Set(MENU.map((d) => d.image)));
