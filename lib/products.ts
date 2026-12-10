export type Product = {
  slug: string;
  name: string;
  short: string;
  intro: string[];
  features: string[];
  applications: string[];
  closing?: { title: string; text: string };
  images: { src: string; w: number; h: number; alt: string }[];
};

const img = (slug: string, n: number, w: number, h: number, alt: string) => ({
  src: `/images/products/${slug}/${n}.png`,
  w,
  h,
  alt,
});

export const products: Product[] = [
  {
    slug: "transparent",
    name: "Transparent BOPP Tape",
    short: "Crystal-clear sealing for everyday cartons and parcels.",
    intro: [
      "Our Transparent BOPP Tape offers strong adhesion, excellent clarity and reliable sealing for a wide range of packaging applications. It is durable, easy to use, and ideal for cartons, boxes, parcels and general packaging.",
      "Designed for consistent performance, it provides a firm grip and smooth application, keeping packages securely sealed during handling, storage and transportation.",
    ],
    features: [
      "Strong adhesion: a secure, long-lasting grip on packaging surfaces",
      "Excellent clarity: a clean, professional transparent finish",
      "Durable and reliable through handling, storage and transport",
      "Smooth application by hand or with compatible dispensers",
      "Versatile for cartons, boxes, parcels and general packaging",
      "Consistent quality across packaging applications",
    ],
    applications: [
      "Carton & box sealing",
      "E-commerce & parcel packaging",
      "Shipping & logistics",
      "Warehouse packaging",
      "Retail packaging",
      "General commercial packaging",
      "Office & everyday packaging",
    ],
    closing: {
      title: "Reliable BOPP packaging tape for everyday sealing",
      text: "Strong grip, smooth application, excellent clarity and dependable sealing: a practical choice for businesses that value quality, consistency and reliability.",
    },
    images: [
      img("transparent", 1, 768, 1024, "Transparent BOPP tape roll on a wooden table"),
      img("transparent", 2, 768, 1024, "Transparent BOPP tape being applied to a carton"),
      img("transparent", 3, 498, 523, "Transparent BOPP tape sealing a cardboard box"),
      img("transparent", 4, 760, 483, "Close-up of transparent BOPP tape finish"),
    ],
  },
  {
    slug: "brown",
    name: "Brown BOPP Tape",
    short: "Heavy-duty, cost-effective sealing for shipping and storage.",
    intro: [
      "Our Brown BOPP Tape provides strong adhesion and secure sealing for cartons, boxes and heavy-duty packaging. It is durable, easy to use, and ideal for shipping, storage and general packaging requirements.",
      "With a firm grip and smooth application, it keeps packages securely sealed during handling and transportation, making it a practical, cost-effective choice for e-commerce, logistics, retail, warehouses and commercial packaging.",
    ],
    features: [
      "Strong adhesion and secure sealing",
      "Durable BOPP backing for reliable performance",
      "Excellent for carton and box sealing",
      "Smooth and easy application",
      "Suitable for heavy-duty packaging",
      "Cost-effective packaging solution",
    ],
    applications: [
      "Carton & box sealing",
      "E-commerce & parcel packaging",
      "Shipping & logistics",
      "Warehouse & storage packaging",
      "Retail & commercial packaging",
      "Heavy-duty packaging",
    ],
    images: [
      img("brown", 1, 738, 489, "Three brown BOPP tape rolls"),
      img("brown", 2, 477, 519, "Single brown BOPP tape roll"),
      img("brown", 3, 517, 519, "Brown BOPP tape sealing a carton"),
      img("brown", 4, 792, 489, "Close-up of brown BOPP tape finish"),
    ],
  },
  {
    slug: "printed",
    name: "Printed BOPP Tape",
    short: "Your logo on every shipment: sealing plus brand visibility.",
    intro: [
      "Our Printed BOPP Tape combines secure packaging with effective brand visibility. Custom logos, brand names or messages are clearly printed on the tape, making it ideal for professional packaging and product identification.",
      "Designed for reliable sealing and easy application, Custom Printed BOPP Tape strengthens your packaging while building consistent brand visibility with every shipment.",
    ],
    features: [
      "Custom logo, name and message printing",
      "Strong adhesion and secure sealing",
      "Durable BOPP backing",
      "Clear and professional printing",
      "Smooth and easy application",
      "Combines packaging with brand promotion",
    ],
    applications: [
      "E-commerce & parcel packaging",
      "Carton & box sealing",
      "Brand & product identification",
      "Shipping & logistics",
      "Retail & commercial packaging",
      "Manufacturing & warehouse packaging",
    ],
    images: [
      img("printed", 1, 760, 1024, "Brown BOPP tape with custom printed logo"),
      img("printed", 2, 850, 921, "Printed BOPP tape roll with brand logo"),
      img("printed", 3, 850, 921, "Transparent printed BOPP tape on a carton"),
      img("printed", 4, 760, 505, "Printed BOPP tape being applied to a box"),
    ],
  },
  {
    slug: "jumbo",
    name: "BOPP Jumbo Rolls",
    short: "Raw material for efficient, high-volume tape production.",
    intro: [
      "Our BOPP Jumbo Rolls are manufactured for efficient, high-quality and consistent tape production. They offer excellent adhesion, strong film strength and smooth unwinding for reliable converting and slitting.",
      "Available in different widths, thicknesses and specifications, they can be customised to your production requirements, helping you achieve consistent quality, less material wastage, higher productivity and cost-effective manufacturing.",
    ],
    features: [
      "High-quality BOPP film construction",
      "Excellent adhesion and film strength",
      "Smooth and consistent unwinding",
      "Available in various widths and thicknesses",
      "Suitable for efficient converting and slitting",
      "Consistent quality for reliable production",
      "Helps reduce material wastage",
      "Cost-effective solution for tape manufacturers",
    ],
    applications: [
      "BOPP adhesive tape manufacturing",
      "Tape coating & converting",
      "Slitting & rewinding operations",
      "Packaging tape production",
      "Industrial adhesive tape production",
      "Custom tape manufacturing",
      "High-volume tape production",
    ],
    closing: {
      title: "Reliable raw material for efficient tape production",
      text: "Consistent quality, higher productivity, reduced wastage and cost-effective manufacturing performance.",
    },
    images: [
      img("jumbo", 1, 777, 515, "Stack of BOPP jumbo rolls"),
      img("jumbo", 2, 759, 515, "Brown and clear BOPP jumbo rolls"),
      img("jumbo", 3, 512, 509, "Two BOPP jumbo rolls side by side"),
      img("jumbo", 4, 512, 509, "BOPP jumbo roll being applied to a carton"),
    ],
  },
];
