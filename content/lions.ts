export type Lion = {
  name: string;
  colors: string;
  image: string;
  type: "traditional" | "led";
};

const PORTRAITS = "/media/lions/portraits";

// Shown on /lions, grouped by `type`, in this order.
export const LIONS: Lion[] = [
  // Traditional
  { name: "A", colors: "Black", image: `${PORTRAITS}/black.jpg`, type: "traditional" },
  { name: "B", colors: "Black/Red", image: `${PORTRAITS}/black-red.jpg`, type: "traditional" },
  { name: "C", colors: "Orange", image: `${PORTRAITS}/orange.jpg`, type: "traditional" },
  { name: "D", colors: "Pink/Black (Blink)", image: `${PORTRAITS}/pink-black-blink.jpg`, type: "traditional" },
  { name: "E", colors: "Red", image: `${PORTRAITS}/red.jpg`, type: "traditional" },
  { name: "F", colors: "Red/Black", image: `${PORTRAITS}/red-black.jpg`, type: "traditional" },
  { name: "G", colors: "Red/Silver", image: `${PORTRAITS}/red-silver.jpg`, type: "traditional" },
  { name: "H", colors: "Red/Water (Spyro)", image: `${PORTRAITS}/red-water-spyro.jpg`, type: "traditional" },
  { name: "I", colors: "White", image: `${PORTRAITS}/white.jpg`, type: "traditional" },
  { name: "J", colors: "White/Gold", image: `${PORTRAITS}/white-gold.jpg`, type: "traditional" },
  { name: "K", colors: "White/Purple", image: `${PORTRAITS}/white-purple.jpg`, type: "traditional" },
  { name: "L", colors: "Yellow", image: `${PORTRAITS}/yellow.jpg`, type: "traditional" },
  { name: "M", colors: "Yellow/Black", image: `${PORTRAITS}/yellow-black.jpg`, type: "traditional" },

  // LED
  { name: "L1", colors: "White/Blue", image: `${PORTRAITS}/white-blue.jpg`, type: "led" },
  { name: "L2", colors: "White/Green", image: `${PORTRAITS}/white-green.jpg`, type: "led" },
];
