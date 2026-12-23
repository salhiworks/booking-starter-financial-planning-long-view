import type { SiteValues } from '../lib/content';
import { crest } from '../content/crests';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** Where each name stands on its hill, nearest first: how far along the outline, and from which side it is read. */
const VIEWS = [
  { id: 'wide', which: 'wide', w: 1440, h: 1080, size: 92, lift: 15, at: [['6%', 'start'], ['95%', 'end'], ['6%', 'start'], ['95%', 'end']] },
  { id: 'mid', which: 'tall', w: 768, h: 1358, size: 62, lift: 11, at: [['6%', 'start'], ['94%', 'end'], ['6%', 'start'], ['94%', 'end']] },
  { id: 'tall', which: 'tall', w: 390, h: 1130, size: 37, lift: 8, at: [['5%', 'start'], ['95%', 'end'], ['5%', 'start'], ['95%', 'end']] },
] as const;

/**
 * How it goes as four hills, one behind the other. The nearest is the first; the names lie along the outlines
 * of the sample photograph. With the owner's own picture, or none, they become four plain lines under it.
 */
export function Meetings({ values }: { values: SiteValues }) {
  const photo = values['meetings.photo'];
  const steps = [1, 2, 3, 4].map((n) => ({ name: values[`meetings.name${n}` as 'meetings.name1'], text: values[`meetings.text${n}` as 'meetings.text1'] }));
  const own = photo?.src.includes('/photos/ridges-') ?? false;
  return (
    <section id="meetings" className={own ? 'hills' : 'hills hills--plain'} aria-labelledby="meetings-title">
      <h2 id="meetings-title" className="hills__title">
        <Emphasis text={values['meetings.title']} />
      </h2>
      <div className="hills__view">
        {photo && <Photo image={photo} className="hills__photo" sizes="100vw" small={own ? { key: '/photos/ridges-tall-900.webp', media: '(max-width: 1023px)', sizes: '100vw' } : undefined} />}
        {own && VIEWS.map((v) => (
          <svg key={v.id} className={`hills__names hills__names--${v.id}`} viewBox={`0 0 ${v.w} ${v.h}`} aria-hidden="true" focusable="false">
            {steps.map((s, i) => {
              const id = `crest-${v.id}-${i}`;
              return (
                <g key={id} className={`hills__name hills__name--${i + 1}`}>
                  <path id={id} d={crest(v.which, 3 - i, v.w, v.h, v.lift)} fill="none" />
                  <text fontSize={v.size} textAnchor={v.at[i][1]}>
                    <textPath href={`#${id}`} startOffset={v.at[i][0]}>
                      {s.name}
                    </textPath>
                  </text>
                </g>
              );
            })}
          </svg>
        ))}
        <ol role="list" className="hills__steps">
          {steps.map((s, i) => (
            <li key={i} className={`hills__step hills__step--${i + 1}`}>
              <h3 className={own ? 'sr-only' : undefined}>{s.name}</h3>
              {s.text && <p>{s.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
