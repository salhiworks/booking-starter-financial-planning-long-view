import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** The room, the way up to it, the whole week's hours and how to reach the firm. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  return (
    <section id="visit" className={photo ? 'visit' : 'visit visit--plain'} aria-labelledby="visit-title">
      {photo && <Photo image={photo} className="visit__photo" sizes="(max-width: 767px) 100vw, 50vw" />}
      <div className="visit__find">
        <h2 id="visit-title">
          <Emphasis text={values['visit.title']} />
        </h2>
        {values['visit.note'] && <p className="visit__note">{values['visit.note']}</p>}
        <Contact business={business} />
      </div>
      <div className="visit__hours">
        <h3>Hours</h3>
        <OpenStatus opening={opening} />
        <Hours business={business} opening={opening} onRetry={onRetry} />
      </div>
    </section>
  );
}
