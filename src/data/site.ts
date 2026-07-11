export const SITE = {
  name: "ChopShop",
  place: "Ghana",
  taglines: {
    primary: "Every bite, made to satisfy.",
    secondary: "Authentic Ghanaian taste with a modern twist.",
    tertiary: "Where flavor meets quality.",
  },
  founded: {
    date: "2019-10-21",
    display: "21 October 2019",
    city: "Accra, Ghana",
  },
  contact: {
    email: "support@chopshopgh.com",
    phone: "0302779009",
    phoneHref: "tel:+233302779009",
    hours: "Mon – Fri, 9am – 5pm",
    address: "Accra, Ghana",
  },
  stats: [
    { value: 10000, suffix: "+", label: "Meals served", grouped: true },
    { value: 50, suffix: "+", label: "Dishes on the menu", grouped: true },
    { value: 2019, suffix: "", label: "Serving Accra with pride", grouped: false },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "X", href: "#" },
  ],
} as const;
