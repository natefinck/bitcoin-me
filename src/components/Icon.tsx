const paths = {
  book: 'M12 6v14m0-14C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z',
  flame: 'M12 22c-4 0-7-3-7-7 0-3 2-5 4-7 0 2 1 3 2 3 2-2 3-5 2-9 4 3 6 8 6 13 0 4-3 7-7 7Zm0 0c-2 0-3-2-3-4 0-1 1-3 3-5 2 2 3 4 3 5 0 2-1 4-3 4Z',
  mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
  shield: 'M12 22s7-4 7-10V5l-7-3-7 3v7c0 6 7 10 7 10Zm-3-10 2 2 4-4',
}

export type IconName = keyof typeof paths

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
