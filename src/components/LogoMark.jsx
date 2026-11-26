export default function LogoMark({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="3.4" strokeLinecap="round">
        <path d="M16 10v44M48 10v44M16 22h32M16 42h32" />
      </g>
      <path d="M16 22L48 42M48 22L16 42" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" opacity="0.55" />
      <g fill="currentColor">
        <circle cx="16" cy="22" r="3.6" />
        <circle cx="48" cy="22" r="3.6" />
        <circle cx="16" cy="42" r="3.6" />
        <circle cx="48" cy="42" r="3.6" />
      </g>
    </svg>
  )
}
