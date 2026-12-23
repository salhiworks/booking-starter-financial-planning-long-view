/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#meetings', label: 'How it goes' },
  { href: '#fees', label: 'Fees' },
  { href: '#bring', label: 'What to bring' },
  { href: '#questions', label: 'Questions' },
  { href: '#visit', label: 'Visit' },
];
