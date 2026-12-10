export const site = {
  name: "Yash Industries",
  tagline: "BOPP Packaging Tape Manufacturer",
  established: 2017,
  /** Plant on Google Maps (floating "Find us" button). */
  mapUrl: "https://maps.app.goo.gl/94iH8KuTaiyzo2Eq6",
  locations: [
    {
      label: "Head office",
      lines: [
        "1/1/2/40/1/2/6, Wadachi Wadi Rd, opposite Ved Tanish",
        "Shree Siddhivinayak Meera, Undri",
        "Pune, Maharashtra 411060",
      ],
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Shree+Siddhivinayak+Meera%2C+Wadachi+Wadi+Rd%2C+Undri%2C+Pune%2C+Maharashtra+411060",
    },
    {
      label: "Plant",
      lines: ["C-98/2/1, Kolvihir Road", "Additional Jejuri MIDC, Jejuri", "Pune – 412303, Maharashtra, India"],
      mapUrl: "https://maps.app.goo.gl/94iH8KuTaiyzo2Eq6",
    },
  ],
  phones: [
    { name: "Nitin Kamble", number: "9527619550" },
    { name: "Varsha Kamble", number: "9527619551" },
  ],
  /** The one business inbox: shown on the site and receives both forms. */
  email: "yashtapes98@gmail.com",
  /** Number used for WhatsApp buttons (assumed to be on WhatsApp; confirm before launch). */
  whatsapp: "9527619550",
  /** Shown in the About section. */
  owner: {
    name: "Nitin Kamble",
    title: "Owner",
    photo: "/images/owner.jpg",
  },
  products: [
    "Transparent BOPP Tape",
    "Brown BOPP Tape",
    "Printed BOPP Tape",
    "BOPP Jumbo Rolls",
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/#contact" },
] as const;
