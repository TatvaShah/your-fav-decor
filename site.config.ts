import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Your Fav Decor",
  tagline: "Luxury decor rental with drapery backdrops, engagement, baby shower and birthday setups, and welcome signs in Toronto.",
  category: "Decor rental",
  schemaType: "LocalBusiness",
  area: "Toronto, ON",
  siteUrl: "https://your-fav-decor-ca.vercel.app",

  theme: {
    preset: "floral-elegant",
    colors: { accent: "#8a4a5a" },
    wordmark: "display",
  },

  hero: {
    eyebrow: "Luxury decor rental in Toronto",
    headline: "Custom event decor and drapery backdrops",
    subhead: "Your Fav Decor is a Toronto luxury decor rental for custom event decor: drapery backdrops, engagement, baby shower and birthday setups, wedding style tablescapes and welcome signs. Now booking 2027 celebrations. DM to book.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/your_fav_decor" },
    images: [
      { src: "/images/post-9.jpg", alt: "A deep green draped backdrop with a matching draped table and burgundy florals by Your Fav Decor", width: 3024, height: 4032 },
      { src: "/images/post-3.jpg", alt: "An ivory draped backdrop with a white pedestal and vases of flowers by Your Fav Decor", width: 3072, height: 4096 },
      { src: "/images/post-11.jpg", alt: "A burgundy and olive drapery backdrop behind a decorated table by Your Fav Decor", width: 3072, height: 4096 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Custom event decor",
    "Drapery backdrops in ivory, olive green and burgundy",
    "Engagement, baby shower and birthday setups",
    "Welcome signs",
  ],

  about: {
    title: "Welcome to Your Fav Decor",
    body: [
      "Your Fav Decor is a Toronto luxury decor rental offering custom event decor and welcome signs across the Greater Toronto Area.",
      "Our setups include soft, flowing drapery backdrops in ivory, olive green and burgundy, soft luxury draping for engagements, dreamy birthday setups, and elegant baby shower celebrations for the little one on the way. Now booking 2027 celebrations. DM to book.",
    ],
    image: { src: "/images/post-9.jpg", alt: "A deep green draped backdrop with a matching draped table and burgundy florals by Your Fav Decor", width: 3024, height: 4032 },
  },

  menu: {
    label: "Services",
    title: "Decor for your celebration",
    variant: "list",
    showPrices: false,
    priceNote: "DM to book. Now booking 2027 celebrations.",
    groups: [
      {
        title: "Decor",
        items: [
          { name: "Drapery backdrops", description: "Soft, flowing drapery in ivory, olive green and deep burgundy." },
          { name: "Engagement setups", description: "Soft luxury draping for your engagement, with every detail thoughtfully styled." },
          { name: "Baby shower and birthday setups", description: "Dreamy setups for birthdays and the sweetest baby shower celebrations." },
          { name: "Wedding style tablescapes and backdrops", description: "Olive green meets deep burgundy for a timeless, romantic celebration." },
          { name: "Welcome signs", description: "Welcome signs for your celebration." },
        ],
      },
    ],
    footnote: "Toronto and the Greater Toronto Area. DM to book.",
  },

  gallery: {
    title: "Recent setups",
    items: [
      { src: "/images/post-9.jpg", width: 3024, height: 4032, alt: "A deep green draped backdrop with a matching draped table and burgundy florals by Your Fav Decor", caption: "An olive green drapery backdrop", href: "https://www.instagram.com/p/DfxMUn4vqxg/" },
      { src: "/images/post-3.jpg", width: 3072, height: 4096, alt: "An ivory draped backdrop with a white pedestal and vases of flowers by Your Fav Decor", caption: "An ivory draped backdrop", href: "https://www.instagram.com/p/DgS8VzOn3jr/" },
      { src: "/images/post-11.jpg", width: 3072, height: 4096, alt: "A burgundy and olive drapery backdrop behind a decorated table by Your Fav Decor", caption: "Burgundy and olive drapery", href: "https://www.instagram.com/p/DfuklgKkbBv/" },
      { src: "/images/post-15.jpg", width: 3072, height: 4096, alt: "Ivory and champagne drapery behind white pedestals with flowers by Your Fav Decor", caption: "Ivory drapery with pedestals", href: "https://www.instagram.com/p/Dfujc_Ykbpj/" },
      { src: "/images/post-6.jpg", width: 3072, height: 4096, alt: "A cream draped backdrop with a white pedestal and a baby's breath arrangement by Your Fav Decor", caption: "A cream backdrop for a birthday", href: "https://www.instagram.com/p/DfxM5RClEuC/" },
      { src: "/images/post-12.jpg", width: 3024, height: 4032, alt: "A deep green draped backdrop with a white bench by Your Fav Decor", caption: "A green draped backdrop", href: "https://www.instagram.com/p/DfuklgKkbBv/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "your_fav_decor",
    embeds: ["https://www.instagram.com/p/DfxMUn4vqxg/", "https://www.instagram.com/p/DgS8VzOn3jr/", "https://www.instagram.com/p/DfuklgKkbBv/"],
  },

  order: {
    label: "How to book",
    title: "Book your decor",
    intro: "DM to book your custom event decor or welcome signs. If you are in the Greater Toronto Area, this is your sign to book us for your special occasion. Now booking 2027 celebrations.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi Your Fav Decor! I would like to book decor.\nEvent type:\nDate:\nCity:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/your_fav_decor" },
    ],
    note: "Toronto and the Greater Toronto Area.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM us on Instagram to book." },
    { q: "Where do you work?", a: "Toronto and across the Greater Toronto Area." },
    { q: "What do you offer?", a: "Custom event decor, drapery backdrops, engagement, baby shower and birthday setups, wedding style tablescapes and welcome signs." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/your_fav_decor/" },
    ],
  },

  seo: {
    title: "Your Fav Decor | Luxury decor rental in Toronto",
    description: "Toronto luxury decor rental for custom event decor, drapery backdrops, engagement, baby shower and birthday setups, and welcome signs. Serving the GTA. DM to book.",
    keywords: ["Your Fav Decor", "Toronto decor rental", "drapery backdrop Toronto", "baby shower decor GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
