export type NavLink = {
  href: string;
  key: string;
  label: string;
};

export const NAV_LINKS: NavLink[] = [
  { href: "/", key: "home", label: "Home" },
  { href: "/booking", key: "booking", label: "Booking" },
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
