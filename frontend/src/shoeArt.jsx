/* Original flat-vector shoe illustrations — one consistent design per
   category, reused across the hero, category strip, and product cards
   so every product of the same type looks identical, the way real
   product photography would. No external images, no brand IP. */

const base = { cap: 'round', join: 'round' };

export function ShoeArt({ type = 'sport', className = '', style = {} }) {
  const common = { viewBox: '0 0 220 140', className, style, xmlns: 'http://www.w3.org/2000/svg' };

  if (type === 'sport') {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id="sportBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2620" />
            <stop offset="100%" stopColor="#161410" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="122" rx="92" ry="9" fill="#000" opacity="0.35" />
        <path d="M18 96c4-18 22-30 46-34 20-3 34-14 52-18 16-4 34-2 46 8 10 8 14 20 14 34v14c0 6-5 10-11 10H30c-8 0-14-6-12-14z" fill="url(#sportBody)" stroke="#3a352a" strokeWidth="1.5" />
        <path d="M18 96c4-18 22-30 46-34 20-3 34-14 52-18 16-4 34-2 46 8" fill="none" stroke="#cf9f4c" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
        <path d="M20 110h158c8 0 14-6 14-14v6c0 10-8 18-18 18H32c-9 0-15-6-14-12z" fill="#0e0c09" stroke="#cf9f4c" strokeWidth="2" />
        <path d="M46 108l8-16M66 106l9-19M87 103l9-21M108 100l8-23" stroke="#e6b95c" strokeWidth="3" strokeLinecap="round" />
        <circle cx="150" cy="60" r="3" fill="#e6b95c" />
        <path d="M160 58c8 2 14 8 16 16" fill="none" stroke="#8a6f38" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'klassik') {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id="dressBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a2c1c" />
            <stop offset="100%" stopColor="#1c140c" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="120" rx="88" ry="8" fill="#000" opacity="0.35" />
        <path d="M24 100c0-14 10-22 24-26 26-8 40-24 62-28 18-3 34 4 40 18 4 9 4 20 4 30v6c0 6-5 10-11 10H36c-8 0-12-4-12-10z" fill="url(#dressBody)" stroke="#4a3a24" strokeWidth="1.5" />
        <path d="M74 74c10-2 18-9 30-16" fill="none" stroke="#cf9f4c" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        <path d="M96 60l6 14M112 54l6 15M128 52l4 16" stroke="#e6b95c" strokeWidth="2" strokeLinecap="round" />
        <path d="M26 108h150c8 0 13-5 13-12v4c0 8-7 14-15 14H38c-8 0-13-3-12-6z" fill="#0e0b08" stroke="#cf9f4c" strokeWidth="2" />
      </svg>
    );
  }

  if (type === 'ishchi') {
    return (
      <svg {...common}>
        <defs>
          <linearGradient id="bootBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#332a1c" />
            <stop offset="100%" stopColor="#181209" />
          </linearGradient>
        </defs>
        <ellipse cx="112" cy="124" rx="90" ry="9" fill="#000" opacity="0.35" />
        <path d="M60 20h56v40c14 2 30 10 40 24 6 8 8 16 8 24v6c0 6-5 10-11 10H34c-8 0-13-5-13-12 0-16 8-30 22-40 8-6 12-10 17-16z" fill="url(#bootBody)" stroke="#4a3d24" strokeWidth="1.5" />
        <path d="M60 20h56" stroke="#cf9f4c" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M66 34h44M66 46h44" stroke="#8a6f38" strokeWidth="2" strokeLinecap="round" />
        <circle cx="72" cy="34" r="2.5" fill="#e6b95c" /><circle cx="110" cy="34" r="2.5" fill="#e6b95c" />
        <circle cx="72" cy="46" r="2.5" fill="#e6b95c" /><circle cx="110" cy="46" r="2.5" fill="#e6b95c" />
        <path d="M24 110h172c8 0 14-6 14-14v6c0 10-8 18-18 18H36c-9 0-14-5-12-10z" fill="#0e0b08" stroke="#cf9f4c" strokeWidth="2" />
      </svg>
    );
  }

  /* sandal */
  return (
    <svg {...common}>
      <defs>
        <linearGradient id="sandalBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2c1c" />
          <stop offset="100%" stopColor="#1c140c" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="112" rx="86" ry="8" fill="#000" opacity="0.35" />
      <path d="M28 92c0-8 6-14 16-14h132c8 0 14 6 14 14v4c0 8-6 14-14 14H44c-9 0-16-6-16-14z" fill="url(#sandalBody)" stroke="#4a3a24" strokeWidth="1.5" />
      <path d="M60 92V50c0-6 5-10 11-10h10c6 0 10 4 10 10v42" fill="none" stroke="#cf9f4c" strokeWidth="4" strokeLinecap="round" />
      <path d="M120 92V56c0-5 4-9 9-9h6c5 0 9 4 9 9v36" fill="none" stroke="#e6b95c" strokeWidth="4" strokeLinecap="round" />
      <path d="M28 96h156" stroke="#8a6f38" strokeWidth="1.5" opacity="0.6" />
    </svg>
  );
}

export const CAT_SHOE_TYPE = {
  sport: 'sport',
  kundalik: 'sport',
  klassik: 'klassik',
  ishchi: 'ishchi',
  sandal: 'sandal',
};
