import { Fragment } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { YearLine, type Answer } from './YearLine';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  answers: readonly Answer[];
  index: number;
  onChange: (index: number, chosen: boolean) => void;
  /** The visitor has moved the line themselves. */
  chosen: boolean;
  onBook: StartBooking;
}

/** The question over a wide pale sky, and one line of years drawn along the hill under it. */
export function Hero({ values, services, business, answers, index, chosen, onChange, onBook }: HeroProps) {
  const first = services.status === 'ready' ? serviceFor(services.data, 'first') : null;
  const locale = business?.locale ?? 'en-GB';
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__title">
        <Emphasis text={values['hero.title']} />
      </h1>
      <YearLine photo={values['hero.photo'] ?? EMPTY} answers={answers} index={index} live={chosen} onChange={onChange} />
      <div className="hero__foot">
        <p className="hero__intro">{values['hero.intro']}</p>
        <div className="hero__act">
          <a className="btn" href="#book" onClick={bookLink(onBook, first?.id)}>
            {values['hero.cta']}
          </a>
          {first && (
            <p className="hero__facts">
              {[
                <Fragment key="d">
                  <span aria-hidden="true">{durationLabel(first.durationMinutes)}</span>
                  <span className="sr-only">{durationSpoken(first.durationMinutes)}</span>
                </Fragment>,
                <Fragment key="p">{priceLabel(first, locale)}</Fragment>,
              ].map((part, i) => (
                <span key={i}>{part}</span>
              ))}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

const EMPTY = { src: '', alt: '' };
