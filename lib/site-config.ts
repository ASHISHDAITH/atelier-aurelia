export const navLinks = [
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "Kids", href: "/collections/kids" },
  { label: "Gifts", href: "/collections/gifts" },
  { label: "High Jewellery", href: "/collections/high-jewellery" },
  { label: "The Maison", href: "/collections/maison" },
  { label: "Private Salon", href: "/#private-salon" },
] as const;

export const footerLinks = [
  ...navLinks,
  { label: "Diamond", href: "/collections/diamond" },
  { label: "Emerald", href: "/collections/emerald" },
  { label: "Ruby", href: "/collections/ruby" },
  { label: "Sapphire", href: "/collections/sapphire" },
  { label: "Pearls", href: "/collections/pearls" },
  { label: "Precious Metals", href: "/collections/precious-metals" },
] as const;

// Keep static generation deterministic; refresh this value when the calendar year changes.
export const copyrightYear = 2026;
