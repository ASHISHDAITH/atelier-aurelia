export const navLinks = [
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "Kids", href: "/collections/kids" },
  { label: "Gifting", href: "/collections/gifts" },
  { label: "High Jewellery", href: "/collections/high-jewellery" },
  { label: "Heritage", href: "/collections/maison" },
  { label: "Fine Jewellery", href: "/#private-salon" },
  { label: "Search", href: "/search" },
] as const;

export const mobileNavGroups = [
  { label: "By wearer", links: [
    { label: "Women", href: "/discover/wearer/women" },
    { label: "Men", href: "/discover/wearer/men" },
    { label: "Kids", href: "/discover/wearer/kids" },
    { label: "Unisex & Shared Signatures", href: "/discover/wearer/unisex-shared" },
  ] },
  { label: "By occasion", links: [
    { label: "Everyday", href: "/discover/occasion/everyday" },
    { label: "Wedding", href: "/discover/occasion/wedding" },
    { label: "Engagement", href: "/discover/occasion/engagement" },
    { label: "Anniversary", href: "/discover/occasion/anniversary" },
    { label: "Evening", href: "/discover/occasion/evening-black-tie" },
    { label: "Gifting", href: "/discover/occasion/gifting" },
  ] },
  { label: "By expression", links: [
    { label: "Contemporary / Gen Z", href: "/discover/expression/contemporary-gen-z" },
    { label: "Minimal & Understated", href: "/discover/expression/minimal-understated" },
    { label: "Bold & Expressive", href: "/discover/expression/bold-expressive" },
    { label: "Timeless & Heirloom", href: "/discover/expression/timeless-heirloom" },
    { label: "Sculptural & Architectural", href: "/discover/expression/sculptural-architectural" },
  ] },
  { label: "The Current Edit", links: [
    { label: "Sculptural Forms", href: "/discover/current-edit/sculptural-forms" },
    { label: "Mixed Metals", href: "/discover/current-edit/mixed-metals" },
    { label: "Colour & Character", href: "/discover/current-edit/colour-character" },
    { label: "Modern Heirlooms", href: "/discover/current-edit/modern-heirlooms" },
    { label: "All collections", href: "/collections" },
  ] },
] as const;

export const mobileNavUtilityLinks = [
  { label: "All Jewellery", href: "/collections/jewellery" },
  { label: "All Collections", href: "/collections" },
  { label: "Search", href: "/search" },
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
