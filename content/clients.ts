export const CLIENT_CATEGORIES = [
  "Corporate & Brands",
  "Malls & Retail",
  "Schools & Universities",
  "Media & Culture",
  "Community & Restaurants",
] as const;

export type ClientCategory = (typeof CLIENT_CATEGORIES)[number];

export type Client = {
  name: string;
  image: string;
  category: ClientCategory;
};

// Past clients, shown in the homepage marquee and the grouped wall on /about.
// Order within a category is the display order.
export const CLIENTS: Client[] = [
  // Corporate & Brands
  { name: "Google", image: "/logos/google.png", category: "Corporate & Brands" },
  { name: "Salesforce", image: "/logos/salesforce.png", category: "Corporate & Brands" },
  { name: "Rogers", image: "/logos/rogers.png", category: "Corporate & Brands" },
  { name: "Snapchat", image: "/logos/snapchat.png", category: "Corporate & Brands" },
  { name: "Cozey", image: "/logos/cozey.png", category: "Corporate & Brands" },
  { name: "Plexcon", image: "/logos/plexcon.png", category: "Corporate & Brands" },
  { name: "Quintessentially", image: "/logos/quintessentially.png", category: "Corporate & Brands" },
  { name: "Ascend", image: "/logos/ascend.png", category: "Corporate & Brands" },
  { name: "JSTDRMN", image: "/logos/jstdrmn.png", category: "Corporate & Brands" },
  { name: "AMPM", image: "/logos/ampm.png", category: "Corporate & Brands" },
  { name: "Casino Rama", image: "/logos/casino-rama.png", category: "Corporate & Brands" },


  // Malls & Retail
  { name: "Yorkdale", image: "/logos/yorkdale.png", category: "Malls & Retail" },
  { name: "Oxford Properties", image: "/logos/oxford.png", category: "Malls & Retail" },
  { name: "The Well", image: "/logos/the-well.png", category: "Malls & Retail" },
  { name: "Gerrard Square", image: "/logos/gerrard-square.png", category: "Malls & Retail" },
  { name: "Hillcrest Mall", image: "/logos/hillcrest.png", category: "Malls & Retail" },
  { name: "Times Square", image: "/logos/times-square.png", category: "Malls & Retail" },
  { name: "Shoppes on Parkway", image: "/logos/shoppes-parkway.png", category: "Malls & Retail" },
  { name: "LCBO", image: "/logos/lcbo.png", category: "Malls & Retail" },
  { name: "No Frills", image: "/logos/no-frills.png", category: "Malls & Retail" },
  { name: "President's Choice", image: "/logos/pc.png", category: "Malls & Retail" },

  // Schools & Universities
  { name: "University of Toronto", image: "/logos/uoft.png", category: "Schools & Universities" },
  { name: "TDSB", image: "/logos/tdsb.png", category: "Schools & Universities" },
  { name: "DDSB", image: "/logos/ddsb-logo.png", category: "Schools & Universities" },
  { name: "Upper Canada", image: "/logos/upper-canada.png", category: "Schools & Universities" },

  // Media & Culture
  { name: "CBC", image: "/logos/cbc.png", category: "Media & Culture" },
  { name: "CP24", image: "/logos/cp24-black-logo.png", category: "Media & Culture" },
  { name: "Royal Ontario Museum", image: "/logos/rom.png", category: "Media & Culture" },

  // Community & Restaurants
  { name: "Chinatown BIA", image: "/logos/chinatown-bia.png", category: "Community & Restaurants" },
  { name: "Chinese Cultural Centre", image: "/logos/ccc.png", category: "Community & Restaurants" },
  { name: "Ching Kwok", image: "/logos/ching-kwok.png", category: "Community & Restaurants" },
  { name: "Sugar Cafe", image: "/logos/sugar-cafe.png", category: "Community & Restaurants" },
  { name: "Asian Dragon Buffet", image: "/logos/asian-dragon-buffet.png", category: "Community & Restaurants" },
];
