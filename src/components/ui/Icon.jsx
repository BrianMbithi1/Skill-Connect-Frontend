const PATHS = {
  tyre: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8 M12 3v2 M12 19v2 M3 12h2 M19 12h2 M5.6 5.6l1.4 1.4 M17 17l1.4 1.4 M5.6 18.4l1.4-1.4 M17 7l1.4-1.4',
  pipe: 'M3 6h8a7 7 0 0 1 7 7v8 M3 11h8a2 2 0 0 1 2 2v8 M3 4v9 M11 21h9',
  plug: 'M9 3v5 M15 3v5 M6 8h12v3a6 6 0 0 1-12 0z M12 17v4',
  grid: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13 M15.5 15.5L21 21',
  clipboard: 'M8 4h8v3H8z M6 5H4v16h16V5h-2 M8 11h8 M8 15h5',
  bookmark: 'M6 3h12v18l-6-5-6 5z',
  toolbox: 'M3 9h18v11H3z M8 9V5h8v4 M3 13h18 M10 13v2h4v-2',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5 4.5-5',
  badge: 'M4 5h16v14H4z M9 10a2 2 0 1 0 0 .01 M6.5 16c.5-2 4.5-2 5 0 M14 9h4 M14 12h4 M14 15h3',
  target: 'M12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14 M12 2v5 M12 17v5 M2 12h5 M17 12h5',
  seal: 'M4 4h16v16H4z M8 12l3 3 5-6',
  siren: 'M6 18v-6a6 6 0 0 1 12 0v6 M4 18h16v3H4z M12 2v2 M3.5 6.5l1.4 1.4 M20.5 6.5l-1.4 1.4',
  clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 7v5l3 2',
  arrow: 'M4 12h15 M13 6l6 6-6 6',
  plus: 'M12 5v14 M5 12h14',
}

export const ICON_NAMES = Object.keys(PATHS)

export default function Icon({ name, className = 'h-5 w-5', title, filled = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      strokeLinejoin="miter"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
    >
      <path d={PATHS[name] ?? PATHS.toolbox} />
    </svg>
  )
}
