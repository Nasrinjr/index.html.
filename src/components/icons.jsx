const svgProps = ({ size = 20, ...rest }) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
  ...rest,
})

export const Phone = (p) => (
  <svg {...svgProps(p)}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

export const FileText = (p) => (
  <svg {...svgProps(p)}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M9 13h6M9 17h4" />
  </svg>
)

export const ArrowLeft = (p) => (
  <svg {...svgProps(p)}>
    <path d="M19 12H5" />
    <path d="M12 19l-7-7 7-7" />
  </svg>
)

export const ArrowRight = (p) => (
  <svg {...svgProps(p)}>
    <path d="M5 12h14" />
    <path d="M12 5l7 7-7 7" />
  </svg>
)

export const ChevronRight = (p) => (
  <svg {...svgProps(p)}>
    <path d="M9 6l6 6-6 6" />
  </svg>
)

export const ChevronLeft = (p) => (
  <svg {...svgProps(p)}>
    <path d="M15 6l-6 6 6 6" />
  </svg>
)

export const MapPin = (p) => (
  <svg {...svgProps(p)}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

export const Menu = (p) => (
  <svg {...svgProps(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

export const Close = (p) => (
  <svg {...svgProps(p)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

export const Check = (p) => (
  <svg {...svgProps(p)}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
)

export const Shield = (p) => (
  <svg {...svgProps(p)}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

export const Clock = (p) => (
  <svg {...svgProps(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
)

export const Tag = (p) => (
  <svg {...svgProps(p)}>
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <circle cx="7" cy="7" r="1.4" />
  </svg>
)

export const Headset = (p) => (
  <svg {...svgProps(p)}>
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
)

export const HardHat = (p) => (
  <svg {...svgProps(p)}>
    <path d="M2 18h20" />
    <path d="M4 18a8 8 0 0 1 16 0" />
    <path d="M10 4h4v5h-4z" />
  </svg>
)

export const ICONS = {
  shield: Shield,
  clock: Clock,
  tag: Tag,
  headset: Headset,
  hardhat: HardHat,
}
