function Svg({ size = 20, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const PhoneIcon = (p) => (
  <Svg {...p}>
    <path d="M6.4 3.6h2.7l1.3 3.4-1.8 1.3a11.4 11.4 0 0 0 5.4 5.4l1.3-1.8 3.4 1.3v2.7a2 2 0 0 1-2.2 2A15.7 15.7 0 0 1 4.4 5.8a2 2 0 0 1 2-2.2Z" />
  </Svg>
);

export const PinIcon = (p) => (
  <Svg {...p}>
    <path d="M12 21.2c3.9-3.4 6.2-6.7 6.2-9.9A6.2 6.2 0 1 0 5.8 11.3c0 4.8 6.2 9.7 6.2 9.7Z" />
    <circle cx="12" cy="10.4" r="2.4" />
  </Svg>
);

export const PaperPlaneIcon = (p) => (
  <Svg {...p}>
    <path d="M21 3 3 10.6l7.2 3.2L21 3Z" />
    <path d="M21 3 13.4 21l-3.2-7.2L21 3Z" />
  </Svg>
);

export const SearchIcon = (p) => (
  <Svg {...p}>
    <circle cx="10.8" cy="10.8" r="6.6" />
    <path d="m15.7 15.7 4.4 4.4" />
  </Svg>
);

export const MenuIcon = (p) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);

export const CloseIcon = (p) => (
  <Svg {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Svg>
);

export const ChevronRightIcon = (p) => (
  <Svg {...p}>
    <path d="m9.5 5 7 7-7 7" />
  </Svg>
);

export const ChevronLeftIcon = (p) => (
  <Svg {...p}>
    <path d="m14.5 5-7 7 7 7" />
  </Svg>
);

export const ArrowLeftIcon = (p) => (
  <Svg {...p}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </Svg>
);

export const ShieldCheckIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3.2 19 6v5.4c0 4.4-2.9 7.9-7 9.4-4.1-1.5-7-5-7-9.4V6l7-2.8Z" />
    <path d="m8.9 11.8 2.2 2.2 4-4.2" />
  </Svg>
);

export const HardHatIcon = (p) => (
  <Svg {...p}>
    <path d="M3.6 16.4a8.4 8.4 0 0 1 16.8 0" />
    <path d="M9.4 8.6V6.4a1.6 1.6 0 0 1 1.6-1.6h2a1.6 1.6 0 0 1 1.6 1.6v2.2" />
    <path d="M2.6 16.4h18.8" />
    <path d="M6.2 16.4v3.2M17.8 16.4v3.2" />
  </Svg>
);

export const HandshakeIcon = (p) => (
  <Svg {...p}>
    <path d="M3 10.6 6.6 7l4.1 1.6" />
    <path d="M21 10.6 17.4 7l-4.1 1.6" />
    <path d="m9.4 12.4-1.6 1.6a1.5 1.5 0 0 0 2.1 2.1l1.1-1.1 1.5 1.5a1.5 1.5 0 0 0 2.1 0l1.6-1.6" />
    <path d="M10.7 8.6 12.4 11l1.3 1.3" />
  </Svg>
);

export const InstagramIcon = (p) => (
  <Svg {...p}>
    <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="4.6" />
    <circle cx="12" cy="12" r="3.9" />
    <circle cx="17.1" cy="6.9" r="0.9" fill="currentColor" stroke="none" />
  </Svg>
);

export const LinkedInIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <path d="M7.6 10.4v6M7.6 7.5v.1M11.6 16.4v-3.6a2.2 2.2 0 0 1 4.4 0v3.6" />
  </Svg>
);

export const TelegramIcon = (p) => (
  <Svg {...p}>
    <path d="M21 4.2 2.9 10.9l5.9 2.2L21 3.6Z" />
    <path d="M21 4.4 12.4 20l-1.9-5.9L21 4.6Z" />
    <path d="m10.5 13.2-1.1 5.2 2.6-2.9" />
  </Svg>
);

export const LogoMark = ({ size = 44 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="square">
      <path d="M9 43V5M39 43V5M9 15h30M9 29h30M6 43h36" />
    </g>
    <path
      d="M9 29 39 15"
      stroke="#C76D49"
      strokeWidth="2.6"
      strokeLinecap="square"
    />
  </svg>
);
