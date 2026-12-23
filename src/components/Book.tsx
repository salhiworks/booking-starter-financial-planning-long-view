import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { StopId } from '../content/stops';
import type { SiteValues } from '../lib/content';
import { WORDS } from '../content/words';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { LifeThing } from './LifeThing';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
  /** What the line stands on, and its words if the visitor moved it there. */
  thing: StopId;
  answer: string | null;
}

/** #book: the brand colour, the thing the visitor stopped at (or the page's own), and the way in. */
export function Book({ values, business, services, onRetry, onBook, thing, answer }: BookProps) {
  const ready = bookingReady(business, services);
  const last = business.status === 'ready' ? lastStep(business.data.policies.autoConfirm) : null;
  return (
    <section id="book" className="book" aria-labelledby="book-title">
      <div className="book__body">
        <h2 id="book-title">
          <Emphasis text={values['book.title']} />
        </h2>
        {answer ? (
          <p className="book__intro">
            You stopped at “{answer}” We’ll put that in your note, and you can change it.
          </p>
        ) : (
          values['book.intro'] && <p className="book__intro">{values['book.intro']}</p>
        )}
        {ready ? (
          <>
            <a className="btn btn--ink btn--big" href="#book" onClick={bookLink(onBook)}>
              Book {WORDS.aBooking}
            </a>
            {last && <p className="book__last">{last.text}</p>}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
      <LifeThing id={thing} key={thing} className="book__thing" />
    </section>
  );
}
