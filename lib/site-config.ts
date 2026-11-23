export const navLinks = [
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "Kids", href: "/collections/kids" },
  { label: "Gifting", href: "/collections/gifts" },
  { label: "High Jewellery", href: "/collections/high-jewellery" },
  { label: "The Maison", href: "/collections/maison" },
  { label: "Private Salon", href: "/#private-salon" },
  { label: "Search", href: "/search" },
] as const;

export const mobileNavGroups = [
  { label: "Shop by audience", links: navLinks.slice(0, 3) },
  { label: "Discover", links: [
    { label: "All Jewellery", href: "/collections/jewellery" },
    { label: "All Collections", href: "/collections" },
    { label: "Gifting", href: "/collections/gifts" },
  ] },
  { label: "Material and gemstone", links: [
    { label: "Yellow Gold", href: "/collections/precious-metals?metal=yellow-gold" },
    { label: "Rose Gold", href: "/collections/precious-metals?metal=rose-gold" },
    { label: "White Gold", href: "/collections/precious-metals?metal=white-gold" },
    { label: "Silver", href: "/collections/silver" },
    { label: "Platinum", href: "/collections/platinum" },
    { label: "Diamond", href: "/collections/diamond" },
    { label: "Emerald", href: "/collections/emerald" },
    { label: "Ruby", href: "/collections/ruby" },
    { label: "Sapphire", href: "/collections/sapphire" },
    { label: "Pearls", href: "/collections/pearls" },
  ] },
  { label: "The Maison", links: navLinks.slice(4) },
] as const;

export const footerLinks = [
  ...navLinks,
  { label: "All Jewellery", href: "/collections/jewellery" },
  { label: "All Collections", href: "/collections" },
  { label: "Silver", href: "/collections/silver" },
  { label: "Platinum", href: "/collections/platinum" },
  { label: "Diamond", href: "/collections/diamond" },
  { label: "Emerald", href: "/collections/emerald" },
  { label: "Ruby", href: "/collections/ruby" },
  { label: "Sapphire", href: "/collections/sapphire" },
  { label: "Pearls", href: "/collections/pearls" },
  { label: "Precious Metals", href: "/collections/precious-metals" },
] as const;

// Keep static generation deterministic; refresh this value when the calendar year changes.
export const copyrightYear = 2026;
