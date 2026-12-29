import React from 'react';

/**
 * Exact #FF4F04 Kruz rounded-triangle mascot mark from Fortunehack45/Kruz
 * (1:1 with Android ic_launcher_foreground.xml & Web KruzBrandMotion.tsx).
 */
export function KruzLogoMark({
  className = 'w-7 h-7',
  color = '#FF4F04',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fill={color}
        d="M 44.8 18.8 Q 50 10 55.2 18.8 L 89.2 78.6 Q 94.2 87.3 84.2 87.3 L 15.8 87.3 Q 5.8 87.3 10.8 78.6 Z"
      />
      <g transform="translate(43.7, 41.8) rotate(23)">
        <rect x="-2.1" y="-4.6" width="4.2" height="9.2" rx="2.1" fill="#FFFFFF" />
      </g>
      <g transform="translate(56.3, 41.8) rotate(-23)">
        <rect x="-2.1" y="-4.6" width="4.2" height="9.2" rx="2.1" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

/**
 * Chunky bold lowercase 'kruz.' wordmark paired with the official Kruz mascot mark,
 * preserving the exact header & footer visual silhouette.
 */
export function YuboWordmark({
  className = 'h-9',
  variant = 'header',
}: {
  className?: string;
  variant?: 'header' | 'footer';
}) {
  const isFooter = variant === 'footer';
  return (
    <svg
      viewBox="0 0 182 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kruz"
      role="img"
      data-no-translate="true"
    >
      {/* Official Kruz rounded-triangle mascot mark */}
      <g transform="translate(4, 7) scale(0.44)">
        <path
          fill={isFooter ? '#FF5A36' : '#0C0C0E'}
          stroke={isFooter ? '#0C0C0E' : '#FFFFFF'}
          strokeWidth={isFooter ? '0' : '6'}
          strokeLinejoin="round"
          d="M 44.8 18.8 Q 50 10 55.2 18.8 L 89.2 78.6 Q 94.2 87.3 84.2 87.3 L 15.8 87.3 Q 5.8 87.3 10.8 78.6 Z"
        />
        <g transform="translate(43.7, 41.8) rotate(23)">
          <rect x="-2.4" y="-5" width="4.8" height="10" rx="2.4" fill="#FFFFFF" />
        </g>
        <g transform="translate(56.3, 41.8) rotate(-23)">
          <rect x="-2.4" y="-5" width="4.8" height="10" rx="2.4" fill="#FFFFFF" />
        </g>
      </g>

      <text
        x="114"
        y="43"
        textAnchor="middle"
        fill={isFooter ? '#FF5A36' : '#FFFFFF'}
        stroke="#0C0C0E"
        strokeWidth={isFooter ? '2.5' : '8'}
        paintOrder="stroke fill"
        strokeLinejoin="round"
        style={{
          fontFamily: '"Archivo", "Archivo Black", sans-serif',
          fontSize: '45px',
          fontWeight: 900,
          fontStyle: 'italic',
          letterSpacing: '-3px',
        }}
      >
        kruz.
      </text>
    </svg>
  );
}

export function AppleIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.12-.98.04-2.17.65-2.87 1.48-.62.71-1.17 1.88-1.02 3 .11.01 1.23.09 2.88-1.36z" />
    </svg>
  );
}

export function AndroidIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.463 11.463 0 00-8.94 0L5.65 5.67c-.19-.28-.54-.37-.83-.22-.3.16-.42.54-.26.85l1.84 3.18C4.07 10.72 2.5 13.06 2.5 15.8h19c0-2.74-1.57-5.08-3.9-6.32zM8.5 13.5a1 1 0 110-2 1 1 0 010 2zm7 0a1 1 0 110-2 1 1 0 010 2z" />
    </svg>
  );
}

export function GooglePlayColorIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3.6 2.4c-.36.38-.6.96-.6 1.72v15.76c0 .76.24 1.34.6 1.72l.1.08 8.83-8.83v-.2L3.7 2.32l-.1.08z" fill="#00D2FF" />
      <path d="M15.47 15.78l-2.94-2.93v-.2l2.94-2.93.07.04 3.49 1.98c1 .56 1 1.49 0 2.06l-3.49 1.94-.07.04z" fill="#FFCE00" />
      <path d="M15.54 15.74L12.53 12.75 3.6 21.68c.33.35.88.4 1.5.04l10.44-5.98z" fill="#FF3A44" />
      <path d="M15.54 9.76L5.1 3.78c-.62-.36-1.17-.31-1.5.04l8.93 8.93 3.01-2.99z" fill="#00F076" />
    </svg>
  );
}

export function YuboShieldBadge({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="6" width="48" height="44" rx="14" fill="#FF5A36" stroke="#0C0C0E" strokeWidth="3.5" />
      <path d="M26 50 L32 58 L38 50" fill="#FF5A36" stroke="#0C0C0E" strokeWidth="3.5" strokeLinejoin="round" />
      <path
        d="M32 14 L44 19 V29 C44 37 38.5 42.5 32 45 C25.5 42.5 20 37 20 29 V19 L32 14 Z"
        fill="#0C0C0E"
      />
      <path
        d="M32 17 L41 20.8 V28.8 C41 35 36.8 39.6 32 41.8 V17 Z"
        fill="#FF5A36"
        opacity="0.92"
      />
    </svg>
  );
}
