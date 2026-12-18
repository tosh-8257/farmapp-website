export function FarmLogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="FARM Loop of Growth Emblem"
    >
      <defs>
        <linearGradient id="farmLoopGrad" x1="12" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="52%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
      </defs>
      <path
        d="M24 27V21.5C24 17.3579 27.3579 14 31.5 14H49L44.8 21.2H31.8C31.3582 21.2 31 21.5582 31 22V27H24Z"
        fill="url(#farmLoopGrad)"
      />
      <path
        d="M44 29.2C42 31.7 38.9 33.2 35.4 33.2H27C23.6863 33.2 21 35.8863 21 39.2C21 42.5137 23.6863 45.2 27 45.2C30.3137 45.2 33 42.5137 33 39.2V36.8H39.6V39.2C39.6 46.1588 33.9588 51.8 27 51.8C20.0412 51.8 14.4 46.1588 14.4 39.2C14.4 32.2412 20.0412 26.6 27 26.6H35.4C38 26.6 40.4 25.6 42.2 24L44 29.2Z"
        fill="url(#farmLoopGrad)"
      />
    </svg>
  );
}

export function FarmCoinGlyph({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 42 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="FARM Coin Symbol"
    >
      <defs>
        <linearGradient id="coinGrad" x1="0" y1="0" x2="42" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
      </defs>
      <rect x="28" y="2" width="8" height="52" rx="4" fill="url(#coinGrad)" />
      <rect x="4" y="12" width="34" height="8" rx="4" fill="url(#coinGrad)" />
      <rect x="8" y="27" width="30" height="7.5" rx="3.75" fill="url(#coinGrad)" />
    </svg>
  );
}
