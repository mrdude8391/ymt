export type Video = {
  title: string;
  src: string; // YouTube embed URL
};

// Featured at the top of /about.
export const DOCUMENTARY: Video = {
  title: "Heart of The Lion - YMT Lion Dance Documentary, Toronto",
  src: "https://www.youtube.com/embed/KaubRCbi7Bc?si=VCsVydF_4hL6SFlm",
};

// Listed on /media.
export const VIDEOS: Video[] = [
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
