import React from 'react';

export default function MonogramLogo({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Monogramme BB - Boubacar Bah"
    >
      <rect
        width="64"
        height="64"
        rx="16"
        className="fill-slate-900 dark:fill-obsidian"
      />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="url(#bb-logo-grad)"
        strokeWidth="2"
      />
      {/* First B */}
      <path
        d="M17 20H27.5C31.09 20 33.5 22.1 33.5 25.2C33.5 27.6 32.1 29.3 29.9 29.9C32.6 30.5 34.3 32.5 34.3 35.4C34.3 39 31.6 41.5 27.6 41.5H17V20ZM22 28.5H26.8C28.4 28.5 29.3 27.6 29.3 26.2C29.3 24.8 28.4 24 26.8 24H22V28.5ZM22 37.5H27.1C28.9 37.5 30 36.5 30 34.9C30 33.3 28.9 32.3 27.1 32.3H22V37.5Z"
        fill="#F8FAFC"
      />
      {/* Second B (Accent) */}
      <path
        d="M35.5 24H43C46 24 48.1 25.8 48.1 28.4C48.1 30.4 46.9 31.8 45.1 32.3C47.4 32.8 48.9 34.5 48.9 37C48.9 40 46.6 42 43.2 42H35.5V24ZM39.7 31.1H42.6C43.9 31.1 44.7 30.4 44.7 29.2C44.7 28.1 43.9 27.4 42.6 27.4H39.7V31.1ZM39.7 38.6H42.9C44.4 38.6 45.3 37.8 45.3 36.5C45.3 35.1 44.4 34.3 42.9 34.3H39.7V38.6Z"
        fill="url(#bb-logo-grad)"
      />
      <defs>
        <linearGradient
          id="bb-logo-grad"
          x1="8"
          y1="8"
          x2="56"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
      </defs>
    </svg>
  );
}
