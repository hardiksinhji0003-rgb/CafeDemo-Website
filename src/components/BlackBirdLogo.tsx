import { memo } from 'react';

interface BlackBirdLogoProps {
  className?: string;
  size?: number;
}

/**
 * Custom geometric Black Bird emblem inspired by a perched silhouette
 * with burnt orange & metallic gold accents. Can pair seamlessly with the
 * real cafe logo/signboard photograph once uploaded.
 */
export const BlackBirdLogo = memo(function BlackBirdLogo({
  className = '',
  size = 36,
}: BlackBirdLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="32"
        cy="32"
        r="30"
        fill="#121216"
        stroke="#C9A45C"
        strokeWidth="1.5"
        strokeOpacity="0.65"
      />
      <circle
        cx="32"
        cy="32"
        r="25"
        stroke="#D96827"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      {/* Stylized sleek black bird silhouette in burnt-orange/gold contour */}
      <path
        d="M46 19C42.5 19 39.2 20.8 36.8 23.4C33.4 20.5 28.4 18.8 22.8 19.6C25.5 22.1 27.2 25.1 27.6 28.2C23.1 28.6 19.2 31.1 16.5 34.8C20.2 34.5 23.8 35.1 26.8 36.6C24.8 40.3 21.6 43.3 17.5 45.4C24.6 45.2 31.4 42.1 36.2 36.5C38.6 33.7 40.3 30.2 41.2 26.5L47.5 23.8L44.2 21.8C44.9 20.8 45.5 19.9 46 19Z"
        fill="#0A0A0C"
        stroke="#EA7D3A"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="40.5" cy="23.2" r="1.35" fill="#C9A45C" />
      <path
        d="M17 48.2C24 46.8 33 46.8 47 48.2"
        stroke="#C9A45C"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
    </svg>
  );
});
