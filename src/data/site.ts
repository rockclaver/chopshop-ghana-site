export const siteConfig = {
  name: "ChopShop",
  kicker: "Ghana",
  tagline: "Ghanaian flavor, elevated",
  description: "Fresh, bold, and made to satisfy — every single plate.",
  email: "support@chopshopgh.com",
  phone: "0302 779 009",
  phoneHref: "tel:0302779009",
  hours: "Mon–Fri, 9am–5pm",
  address: "Accra, Ghana",
  orderHref: "#order",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const socialLinks = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "TikTok", href: "#" },
];

export const stats = [
  { value: 10000, suffix: "+", label: "Meals served", animate: true },
  { value: 50, suffix: "+", label: "Dishes on the menu", animate: true },
  { value: 2019, suffix: "", label: "Serving Accra since", animate: false },
];

export const processSteps = [
  {
    step: "01",
    title: "Cook with care",
    description:
      "Every pot starts with fresh, local ingredients and recipes rooted in Ghanaian tradition.",
  },
  {
    step: "02",
    title: "Choose your food",
    description:
      "Browse signature plates and trending favourites, then build the order that fits your craving.",
  },
  {
    step: "03",
    title: "Fast delivery",
    description:
      "Your plate is packed hot and dispatched fast, so it arrives just the way it left our kitchen.",
  },
];

export const categoryTabs = [
  { key: "all", label: "All" },
  { key: "rice", label: "Rice" },
  { key: "yam", label: "Yam" },
  { key: "banku", label: "Banku" },
  { key: "seafood", label: "Seafood" },
  { key: "grills", label: "Grills" },
] as const;
