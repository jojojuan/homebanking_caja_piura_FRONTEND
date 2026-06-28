export default function Logo({
  size = 44,
  wordmark = true,
  variant = 'dark',
  subtitle = 'BANCA POR INTERNET',
}) {
  const textColor = variant === 'light' ? '#ffffff' : '#003A70'
  const subColor = variant === 'light' ? 'rgba(255,255,255,.86)' : '#6B7280'
  const nameSize = Math.round(size * 0.48)
  const subSize = Math.max(9, Math.round(size * 0.22))

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Caja Piura"
        role="img"
      >
        <defs>
          <linearGradient id="cpLogoBlue" x1="6" y1="7" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#005BAA" />
            <stop offset="1" stopColor="#002B55" />
          </linearGradient>
        </defs>
        <rect x="5" y="6" width="38" height="36" rx="12" fill="url(#cpLogoBlue)" />
        <path d="M13 30.5c5.2-10.1 12.4-15.7 21.9-17.2 1.2-.2 2.1 1.1 1.5 2.1-4 7.4-10.5 12.2-19.5 14.5l-3.9.9Z" fill="#F4B000" />
        <path d="M15 33h18" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="33.5" cy="16.5" r="3.4" fill="#fff" opacity=".95" />
      </svg>

      {wordmark && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.04 }}>
          <span style={{ fontWeight: 850, fontSize: nameSize, color: textColor, letterSpacing: '-0.5px' }}>
            Caja Piura
          </span>
          {subtitle && (
            <span style={{ fontSize: subSize, fontWeight: 750, color: subColor, letterSpacing: '1.15px' }}>
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  )
}
