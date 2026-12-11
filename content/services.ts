export type Service = {
  title: string;
  image: string;
  alt: string;
  caption: string;
};

// The "Our Services" cards on the home page, in display order.
export const SERVICES: Service[] = [
  {
    title: "Weddings",
    image: "/wedding.jpeg",
    alt: "wedding",
    caption: "Make your special day unforgettable!",
  },
  {
    title: "Special Celebrations",
    image: "/celebrations.jpg",
    alt: "special",
    caption: "Add excitement to your party!",
  },
  {
    title: "Corporate Events",
    image: "/corporate.jpeg",
    alt: "corporate events",
    caption: "Impress clients and boost morale!",
  },
];
