import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { WORDS } from '../content/words';
import { bookLink } from '../lib/bookLink';
import { NAV } from '../lib/nav';
import { Disclosure } from './parts/Disclosure';

const YEAR = new Date().getFullYear();

/** The foot of the page. The owner's regulatory details appear here once they are written (Website → Footer). */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="site-footer">
      <p className="site-footer__name">{values['brand.wordmark']}</p>
      <p className="site-footer__line">{values['footer.tagline']}</p>
      <nav className="site-footer__nav" aria-label="Footer">
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
          <li>
            <a href="#book" onClick={bookLink(onBook)}>
              Book {WORDS.aBooking}
            </a>
          </li>
        </ul>
      </nav>
      {values['footer.regulatory'] && <p className="site-footer__regulatory">{values['footer.regulatory']}</p>}
      <div className="site-footer__small">
        <p>
          © {YEAR} {name}
        </p>
        <Disclosure values={values} />
        <a href="/admin/">Owner login</a>
      </div>
    </footer>
  );
}
