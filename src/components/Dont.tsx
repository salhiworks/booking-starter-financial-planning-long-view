import type { SiteValues } from '../lib/content';

/** Three slightly different strokes of the same pen. */
const STROKES = [
  'M4 15C120 9 240 13 420 10S780 5 996 9',
  'M2 8c170 6 330 1 500 5s330 2 494-5',
  'M6 13c150-7 350-3 480-6s350 8 508 2',
];

/** What the firm doesn't do, in big type, crossed out by hand. */
export function Dont({ values }: { values: SiteValues }) {
  const items = values['dont.items'];
  if (!items.length) return null;
  return (
    <section id="dont" className="dont" aria-labelledby="dont-title">
      <h2 id="dont-title" className="dont__title">
        {values['dont.title']}
      </h2>
      <ul role="list" className="dont__list">
        {items.map((item, i) => (
          <li key={i}>
            <span className="dont__what">
              {item.what}
              <svg viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path d={STROKES[i % STROKES.length]} />
              </svg>
            </span>
          </li>
        ))}
      </ul>
      {values['dont.text'] && <p className="dont__text">{values['dont.text']}</p>}
    </section>
  );
}
