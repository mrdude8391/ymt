export const NAV_LINKS = [
  { href: "/", key: "home", label: "Home" },
  { href: "/booking", key: "booking ", label: "Booking " },
  { href: "/about", key: "about_us", label: "About Us" },
  { href: "/lions", key: "lions", label: "Meet the Lions" },
  { href: "/media", key: "media", label: "Media" },
  {
    href: "https://forms.gle/XpGNWQ5CCeqXA3ci9",
    key: "join",
    label: "Join Us",
  },
  // { href: '/schedule', key: 'schedule', label: 'Schedule' },
];

export const MEDIA_ICONS = [
  {
    name: "instagram",
    icon: "./socials/ig.svg",
    link: "https://www.instagram.com/ymtliondance/",
  },
  {
    name: "youtube",
    icon: "./socials/youtube.svg",
    link: "https://www.youtube.com/@ymtliondance",
  },
  {
    name: "tiktok",
    icon: "./socials/tiktok.svg",
    link: "https://www.tiktok.com/@ymtliondance",
  },
  {
    name: "linkedin",
    icon: "./socials/linkedin.svg",
    link: "https://www.linkedin.com/company/ymt-lion-dance",
  },
];

export const MEDIA_VIDEOS = [
  {
    title: "YMT Lion Dance - CNY 2025 YEAR OF THE 🐍 RECAP",
    src: "https://www.youtube.com/embed/HXlENiEkwgY?si=TWUn8pBjede0sGfD",
  },
  {
    title: "Toronto Lion Dance, Wai Mo Promo 2024 | 加拿大威武醒獅團",
    src: "https://www.youtube.com/embed/gxz5X_cH26Q?si=iSglglQkQ6ko3KXH",
  },
  {
    title:
      "Canadian National Lion Dance Championships 2024 加拿大全國舞獅錦標賽",
    src: "https://www.youtube.com/embed/QP8lCNFtHm4?si=WZgbW1ub7wkm0t9h",
  },
];

export const LED_LION_PORTRAITS = [
  {
    name: "L1",
    colors: "White/Blue",
    image: "/media/lions/portraits/white-blue.jpg",
  },
  {
    name: "L2",
    colors: "White/Green",
    image: "/media/lions/portraits/white-green.jpg",
  },
];

export const LION_PORTRAITS = [
  {
    name: "A",
    colors: "Black",
    image: "/media/lions/portraits/black.jpg",
  },
  {
    name: "B",
    colors: "Black/Red",
    image: "/media/lions/portraits/black-red.jpg",
  },
  {
    name: "C",
    colors: "Orange",
    image: "/media/lions/portraits/orange.jpg",
  },
  {
    name: "D",
    colors: "Pink/Black (Blink)",
    image: "/media/lions/portraits/pink-black-blink.jpg",
  },
  {
    name: "E",
    colors: "Red",
    image: "/media/lions/portraits/red.jpg",
  },
  {
    name: "F",
    colors: "Red/Black",
    image: "/media/lions/portraits/red-black.jpg",
  },
  {
    name: "G",
    colors: "Red/Silver",
    image: "/media/lions/portraits/red-silver.jpg",
  },
  {
    name: "H",
    colors: "Red/Water (Spyro)",
    image: "/media/lions/portraits/red-water-spyro.jpg",
  },
  {
    name: "I",
    colors: "White",
    image: "/media/lions/portraits/white.jpg",
  },
  {
    name: "J",
    colors: "White/Gold",
    image: "/media/lions/portraits/white-gold.jpg",
  },
  {
    name: "K",
    colors: "White/Purple",
    image: "/media/lions/portraits/white-purple.jpg",
  },
  {
    name: "L",
    colors: "Yellow",
    image: "/media/lions/portraits/yellow.jpg",
  },
  {
    name: "M",
    colors: "Yellow/Black",
    image: "/media/lions/portraits/yellow-black.jpg",
  },
]

export const CLIENT_CATEGORIES = [
  "Corporate & Brands",
  "Malls & Retail",
  "Schools & Universities",
  "Media & Culture",
  "Community & Restaurants",
] as const;

export type ClientCategory = (typeof CLIENT_CATEGORIES)[number];

export type ClientLogo = {
  name: string;
  image: string;
  category: ClientCategory;
};

// Past clients, shown in the homepage marquee and the grouped wall on /about.
// Order within a category is the display order.
export const LOGOS: ClientLogo[] = [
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

export const PHOTOS_2026 = [
  { src: "/sep-2026/1.jpg", alt: "Photo 1" },
  { src: "/sep-2026/2.jpg", alt: "Photo 2" },
  { src: "/sep-2026/3.jpg", alt: "Photo 3" },
  { src: "/sep-2026/4.jpg", alt: "Photo 4" },
  { src: "/sep-2026/5.jpg", alt: "Photo 5" },
  { src: "/sep-2026/6.jpg", alt: "Photo 6" },
  { src: "/sep-2026/7.jpg", alt: "Photo 7" },
  { src: "/sep-2026/8.jpg", alt: "Photo 8" },
  { src: "/sep-2026/9-the-well.jpg", alt: "Photo 9" },
  { src: "/sep-2026/10-stackt-market-0.jpg", alt: "Photo 10" },
  { src: "/sep-2026/11-stackt-market-1.jpg", alt: "Photo 11" },
];
