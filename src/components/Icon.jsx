const paths = {
  phone:
    'M6.6 3.5h-.9A2.2 2.2 0 0 0 3.5 5.7c0 8.2 6.6 14.8 14.8 14.8a2.2 2.2 0 0 0 2.2-2.2v-.9a1.3 1.3 0 0 0-1-1.3l-2.7-.6a1.3 1.3 0 0 0-1.3.5l-.8 1a12.7 12.7 0 0 1-5.6-5.6l1-.8a1.3 1.3 0 0 0 .5-1.3l-.6-2.7a1.3 1.3 0 0 0-1.3-1Z',
  headset:
    'M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3',
  handshake: [
    'm11 17 2 2a1 1 0 1 0 3-3',
    'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7.1-.9l.5.3a2 2 0 0 0 1.4.3L21 4',
    'm21 3 1 11h-2',
    'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3',
    'M3 4h8',
  ],
  hardhat: [
    'M3.6 17.6h16.8',
    'M6.4 17.6v-2.9a5.6 5.6 0 0 1 11.2 0v2.9',
    'M9.4 8.4V6.4a2.6 2.6 0 0 1 5.2 0v2',
  ],
  clock: ['M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Z', 'M12 7.6V12l3 1.9'],
  shield: ['M12 3.2 5.2 6v5.8c0 4.4 2.9 7.7 6.8 8.9 3.9-1.2 6.8-4.5 6.8-8.9V6L12 3.2Z', 'm9.1 11.9 2 2 3.9-4'],
  arrowUpLeft: ['M17 17 7 7', 'M7 15.4V7h8.4'],
  arrowLeft: ['M20 12H4', 'm10 6-6 6 6 6'],
  chevronRight: 'm9.5 5 7 7-7 7',
  chevronLeft: 'm14.5 5-7 7 7 7',
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  close: ['M6 6l12 12', 'M18 6 6 18'],
  mapPin: ['M12 21.2s6.8-5.3 6.8-11A6.8 6.8 0 0 0 5.2 10.2c0 5.7 6.8 11 6.8 11Z', 'M12 12.4a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z'],
  check: 'm5 12.6 4.6 4.6L19 7.4',
  mail: ['M3.5 6.5h17v11h-17z', 'm4 7 8 6 8-6'],
}

export default function Icon({ name, size = 24, strokeWidth = 1.7, className, ...rest }) {
  const shape = paths[name]
  const list = Array.isArray(shape) ? shape : [shape]

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {list.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
