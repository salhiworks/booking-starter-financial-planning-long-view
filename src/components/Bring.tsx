import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** Each thing on the table: its field, and the pen loop round it in the picture's own units (1500 by 1000). */
const THINGS = [
  { id: 'envelopes', d: 'M948 96C1010 24 1210 14 1330 60c96 40 92 196 24 262-72 62-330 66-398 6-62-58-66-180 18-254' },
  { id: 'notebook', d: 'M66 650c70-94 330-108 418-40 62 54 66 250 10 318-66 72-350 74-424 8-60-60-62-220 22-306' },
  { id: 'keys', d: 'M640 318c80-44 236-22 282 52 40 70-26 226-110 284-84 46-206 22-232-66-22-88 4-190 74-272' },
  { id: 'glasses', d: 'M946 590c80-60 350-60 414 6 58 70 54 262-4 324-70 56-330 60-404 4-64-60-68-240 26-346' },
  { id: 'mug', d: 'M88 92C150 34 330 30 382 96c44 70 34 190-22 236-66 46-220 44-276-10-48-60-50-164 24-240' },
] as const;

/** What to bring: a kitchen table from above, a pen loop round each thing and a note beside it. On phones, plank by plank. */
export function Bring({ values }: { values: SiteValues }) {
  const photo = values['bring.photo'];
  const own = photo?.src.includes('/photos/table-') ?? false;
  return (
    <section id="bring" className={`bring${own ? '' : ' bring--plain'}`} aria-labelledby="bring-title">
      {photo && <Photo image={photo} className="bring__photo" sizes="(max-width: 767px) 1px, 100vw" />}
      <div className="bring__head">
        <h2 id="bring-title">
          <Emphasis text={values['bring.title']} />
        </h2>
        {values['bring.text'] && <p>{values['bring.text']}</p>}
      </div>
      <ul role="list" className="bring__things">
        {THINGS.map((t) => {
          const note = values[`bring.${t.id}`];
          if (!note) return null;
          return (
            <li key={t.id} className={`thing thing--${t.id}`}>
              {own && photo && (
                <span className="thing__plank">
                  <Photo image={{ ...photo, alt: '' }} className="thing__photo" sizes="(max-width: 767px) 230vw, 1px" />
                </span>
              )}
              {own && (
                <svg className="thing__loop" viewBox="0 0 1500 1000" aria-hidden="true" focusable="false">
                  <path d={t.d} pathLength={1} />
                </svg>
              )}
              <p className="thing__note">{note}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
