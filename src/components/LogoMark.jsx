export default function LogoMark({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#E2E8F0" strokeWidth="3.2" strokeLinecap="round">
        <path d="M18 12v40M46 12v40M18 24h28M18 44h28" />
      </g>
      <path d="M18 24L46 44" stroke="#F47B20" strokeWidth="3.2" strokeLinecap="round" />
      <g fill="#F47B20">
        <circle cx="18" cy="24" r="3.8" />
        <circle cx="46" cy="24" r="3.8" />
        <circle cx="18" cy="44" r="3.8" />
        <circle cx="46" cy="44" r="3.8" />
      </g>
    </svg>
  )
}
