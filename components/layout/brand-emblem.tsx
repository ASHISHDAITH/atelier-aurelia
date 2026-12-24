export function BrandEmblem() {
  return (
    <svg
      aria-hidden="true"
      className="brand-emblem"
      focusable="false"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="atelier-gold" x1="10" y1="7" x2="54" y2="57" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFF0C8" />
          <stop offset=".34" stopColor="#E8C77E" />
          <stop offset=".7" stopColor="#B9873F" />
          <stop offset="1" stopColor="#F0D99D" />
        </linearGradient>
        <linearGradient id="atelier-diamond" x1="22" y1="22" x2="42" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".52" stopColor="#F3EAD8" />
          <stop offset="1" stopColor="#B7A889" />
        </linearGradient>
      </defs>
      <g fill="url(#atelier-gold)" stroke="#8A642E" strokeLinejoin="round" strokeWidth=".9">
        <path d="M32 4.5C25.4 14 21.8 22 32 31.2 42.2 22 38.6 14 32 4.5Z" />
        <path d="M59.5 32C50 25.4 42 21.8 32.8 32 42 42.2 50 38.6 59.5 32Z" />
        <path d="M32 59.5C38.6 50 42.2 42 32 32.8 21.8 42 25.4 50 32 59.5Z" />
        <path d="M4.5 32C14 38.6 22 42.2 31.2 32 22 21.8 14 25.4 4.5 32Z" />
      </g>
      <path d="M32 20.5 43.5 32 32 43.5 20.5 32Z" fill="#9B7138" />
      <path d="M32 22.5 41.5 32 32 41.5 22.5 32Z" fill="url(#atelier-diamond)" stroke="#FFF1D1" strokeWidth="1.1" />
      <path d="M32 22.5 32 41.5M22.5 32H41.5M22.5 32 32 32 41.5 32" fill="none" stroke="#B5965D" strokeWidth=".85" />
      <path d="M32 22.5 36.5 32 32 41.5 27.5 32Z" fill="#FFFFFF" fillOpacity=".52" />
      <circle cx="32" cy="32" r="2.1" fill="#FFF9E9" />
    </svg>
  );
}
