export type GalleryPhoto = {
  src: string;
  alt: string;
};

// Photos from September 2026, shown on /media.
export const GALLERY_SEP_2026: GalleryPhoto[] = [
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

// The large group photo at the bottom of the home page.
export const HOME_GROUP_PHOTO: GalleryPhoto = {
  src: "/sep-2026/grand-opening-group-photo.jpg",
  alt: "group photo",
};
