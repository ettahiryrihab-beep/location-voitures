const SHAPES = {
  Sport: {
    body: "M18 118c0-12 20-18 52-22l48-22c30-18 80-24 122-18 33 5 62 20 88 36l40 8c14 3 20 10 20 20v8H18z",
    glass: "M126 78c28-14 70-18 108-14 24 3 46 14 66 26H112z",
  },
  SUV: {
    body: "M18 120V98c0-6 6-10 14-12l58-12 38-34c8-6 20-8 30-8h120c12 0 22 4 30 12l30 32 28 8c10 3 14 9 14 18v20z",
    glass: "M130 54c6-5 14-6 22-6h118c8 0 16 3 22 9l24 28H100z",
  },
  Berline: {
    body: "M16 118c0-12 14-16 44-20l52-22c28-18 68-26 118-24 40 2 70 16 92 32l46 12c14 4 20 12 20 22v6H16z",
    glass: "M120 80c26-14 62-20 106-18 30 1 56 12 78 26H108z",
  },
};

// Silhouette dessinée en SVG. Si tu as une vraie photo: <img src={car.image} />
export default function CarArt({ category = "Sport", className = "" }) {
  const s = SHAPES[category] || SHAPES.Sport;
  return (
    <svg viewBox="0 0 420 160" className={className} aria-hidden="true">
      <ellipse cx="210" cy="148" rx="185" ry="12" fill="#000" opacity="0.4" />
      <path d={s.body} fill="#2B1A16" stroke="#A5BCD6" strokeWidth="1.8" />
      <path d={s.glass} fill="#A5BCD6" opacity="0.35" />
      <circle cx="104" cy="124" r="25" fill="#140D0B" stroke="#F5EFC6" strokeOpacity="0.5" strokeWidth="2.5" />
      <circle cx="104" cy="124" r="9" fill="#4A2E27" />
      <circle cx="318" cy="124" r="25" fill="#140D0B" stroke="#F5EFC6" strokeOpacity="0.5" strokeWidth="2.5" />
      <circle cx="318" cy="124" r="9" fill="#4A2E27" />
      <rect x="376" y="98" width="24" height="4" rx="2" fill="#F5EFC6" />
    </svg>
  );
}