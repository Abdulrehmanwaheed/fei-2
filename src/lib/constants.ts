export const SITE = {
  name: "FEI",
  fullName: "Far Eastern Impex",
  tagline: "Powering Pakistan's Food & Beverage Industry",
  description:
    "Food ingredients, processing machinery, fragrances, and baking solutions — under one roof.",
  phone: "+92 21 3452 0127",
  tollFree: "021 111 110 786",
  email: "info@fei.com.pk",
  salesEmail: "sales@fei.com.pk",
  address: "Tabba Tower, 4th Floor, D-39 BLOCK-9, Clifton, Karachi-75600",
  foundedYear: 1959,
  social: {
    facebook: "https://www.facebook.com/feikhi",
    linkedin: "https://www.linkedin.com/company/far-eastern-impex-private-limited",
    youtube: "https://www.youtube.com/channel/UCGPkHU1SKwGmKetFHh0Mz8g",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Business Divisions", href: "/business-units" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Services", href: "/services" },
  { label: "Innovation", href: "/innovation" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
] as const;

export const BUSINESS_UNITS = [
  {
    id: "food-ingredients",
    title: "Food Ingredients",
    description:
      "Your one stop solution provider for all the food ingredient needs.",
    href: "/business-units/food-ingredients",
  },
  {
    id: "engineering-automation",
    title: "Engineering & Automation",
    description:
      "Expert engineering services in food processing, packaging, inspection, and quality assurance.",
    href: "/business-units/engineering",
  },
  {
    id: "scents-care",
    title: "Scents & Care",
    description:
      "High quality fragrances and active ingredients for cosmetics, toiletries and personal care.",
    href: "/business-units/scents-care",
  },
  {
    id: "vibgyor",
    title: "Vibgyor Culinary Solutions",
    description:
      "High quality baking ingredients for the HoReCa sector in Pakistan.",
    href: "/business-units/vibgyor",
  },
] as const;

export const METRICS = [
  { value: 60, suffix: "+", label: "Years in Business" },
  { value: 500, suffix: "+", label: "Products & Solutions" },
  { value: 4, suffix: "", label: "Business Divisions" },
  { value: 3, suffix: "", label: "Quality Certifications" },
] as const;

export const WHY_FEI = [
  {
    title: "In-House R&D Lab",
    description:
      "400+ formulations developed annually by our in-house team of food technologists and flavor experts.",
    icon: "FlaskConical",
  },
  {
    title: "Certified Production",
    description:
      "ISO 9001:2015, FSSC 22000, and HALAL certified facility ensuring global quality standards.",
    icon: "ShieldCheck",
  },
  {
    title: "Pan-Pakistan Support",
    description:
      "Engineers stationed in Karachi, Lahore, and Multan. Committed 48-hour service SLA.",
    icon: "Headphones",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "With the metalised film application for our spices, it was impossible to detect foreign metal particles until we received our first CEIA Metal Detector. The specialized Multi Spectrum technology ensures high efficiency.",
    author: "Senior Quality Manager",
    company: "Leading Spice Manufacturer",
  },
  {
    quote:
      "With our high speed carton making lines, High Speed ISHIDA Check weighers are the right solution, ensuring our customers receive products with the correct weight.",
    author: "Operations Director",
    company: "Major Confectionery Brand",
  },
  {
    quote:
      "We have been using the ISHIDA XRAYs for our SKUs and have been impressed with the speed, quality and after sales support from Far Eastern Impex.",
    author: "Plant Manager",
    company: "Beverage Company",
  },
  {
    quote:
      "Since years, Far Eastern Impex has been our supplier of choice for flavors. The consistency and quality have always been paramount.",
    author: "R&D Director",
    company: "Food Manufacturing Group",
  },
] as const;

export const HERO_SLIDES = [
  {
    id: "food",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1920&q=80",
    gradientFrom: "#FEF3C7",
    gradientVia: "#FDE68A",
    gradientTo: "#FCD34D",
    headline: "Powering Pakistan's Food Industry",
    subhead:
      "Food ingredients, processing machinery, and more — under one roof.",
    accentLabel: "Food Ingredients",
    accentColor: "amber",
  },
  {
    id: "engineering",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=80",
    gradientFrom: "#DBEAFE",
    gradientVia: "#BFDBFE",
    gradientTo: "#93C5FD",
    headline: "Engineering Food Processing Excellence",
    subhead:
      "Packaging, inspection, and quality assurance solutions for every line.",
    accentLabel: "Engineering & Automation",
    accentColor: "blue",
  },
  {
    id: "scents",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1920&q=80",
    gradientFrom: "#FCE7F3",
    gradientVia: "#FBCFE8",
    gradientTo: "#F9A8D4",
    headline: "Fragrances for Cosmetics & Care",
    subhead:
      "High-quality scents and active ingredients for personal care products.",
    accentLabel: "Scents & Care",
    accentColor: "rose",
  },
  {
    id: "vibgyor",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&q=80",
    gradientFrom: "#FEF3C7",
    gradientVia: "#FED7AA",
    gradientTo: "#FDBA74",
    headline: "Premium Baking for Professionals",
    subhead:
      "Culinary solutions for hotels, restaurants, cafes, and bakeries.",
    accentLabel: "Vibgyor Culinary Solutions",
    accentColor: "red",
  },
] as const;

export const CERTIFICATIONS = [
  "ISO 9001:2015",
  "FSSC 22000",
  "HALAL",
] as const;

export const PRINCIPALS = [
  "ISHIDA",
  "CEIA",
  "YAMATO",
  "MULTIVAC",
  "BIZZOZZERO",
  "GEA",
  "TETRA PAK",
  "BUHLER",
] as const;
