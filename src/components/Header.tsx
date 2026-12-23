import type { StartBooking } from '../App';
import { WORDS } from '../content/words';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';

/** The name, four links and Book, straight on the sky; on paper once the page moves. */
export function Header({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const { scrolled, open, setOpen } = useHeader(24);
  const logo = values['brand.logo'];
  const book = bookLink(onBook);
  const close = () => setOpen(false);
  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="wordmark" href="#top" onClick={close}>
        {logo ? <img src={logo.src} alt={values['brand.wordmark']} width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
        <span className="sr-only">, top of the page</span>
      </a>
      <nav className="site-nav" aria-label="Sections">
        <ul role="list">
          {NAV.filter((item) => item.header !== false).map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a
        className="btn btn--ink btn--header"
        href="#book"
        onClick={(e) => {
          close();
          book(e);
        }}
      >
        Book<span className="btn__more"> {WORDS.aBooking}</span>
      </a>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="phone-menu" className="phone-menu" aria-label="Sections, menu" hidden={!open}>
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={close}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
