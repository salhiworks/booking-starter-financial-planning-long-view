import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, ordered, priceLabel, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';

interface FeesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** Every service the engine lists, each drawn as a line as long as the meeting, with its fee and its own Book link. */
export function Fees({ values, services, business, onRetry, onBook }: FeesProps) {
  const locale = business?.locale ?? 'en-GB';
  const list = services.status === 'ready' ? ordered(services.data) : [];
  const longest = Math.max(1, ...list.map((s) => s.durationMinutes));
  return (
    <section id="fees" className="fees" aria-labelledby="fees-title">
      <div className="fees__head">
        <h2 id="fees-title">
          <Emphasis text={values['services.title']} />
        </h2>
        {values['services.text'] && <p>{values['services.text']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn’t load the fees just now.</p>
        </Notice>
      )}
      <ul role="list" className="fees__list">
        {list.map((s) => {
          const { lead, goodFor } = splitDescription(s.description);
          return (
            <li key={s.id} className="fee" style={{ '--long': s.durationMinutes / longest } as CSSProperties}>
              <h3 className="fee__name">{s.name}</h3>
              <p className="fee__price">{priceLabel(s, locale)}</p>
              <div className="fee__line">
                <svg className="fee__pen" viewBox="0 0 1000 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path d="M0 6.6C60 5 118 7.8 182 6.4S300 4.7 371 6.1s120 1.9 196-.1 136-.9 209 .4 150-.9 224-.2" />
                </svg>
                <span className="fee__length">
                  <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                  <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                </span>
              </div>
              <p className="fee__text">
                {lead}
                {goodFor && <span className="fee__for"> For {goodFor[0].toLowerCase() + goodFor.slice(1)}.</span>}
              </p>
              <a className="btn btn--line fee__book" href="#book" onClick={bookLink(onBook, s.id)}>
                Book<span className="sr-only"> {s.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
