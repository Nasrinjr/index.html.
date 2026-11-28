export default function Logo({ size = 44, showTagline = true }) {
  return (
    <span className="brand">
      <svg
        className="brand-mark"
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M13 8v32M35 8v32" />
          <path d="M13 17h22M13 26h22M13 35h22" />
          <path d="M13 35 35 17" />
        </g>
      </svg>
      <span className="brand-text">
        <span className="brand-name">داربست فلزی فرهاد</span>
        {showTagline && <span className="brand-tagline">اجرای داربست لوله و بست</span>}
      </span>
    </span>
  )
}
