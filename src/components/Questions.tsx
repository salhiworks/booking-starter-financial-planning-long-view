import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { LifeThing } from './LifeThing';
import { Photo } from './Photo';

/** Questions, beside a real wall with the drawn boots left on it (only on the sample wall: another picture stands alone). */
export function Questions({ values }: { values: SiteValues }) {
  const photo = values['questions.photo'];
  const items = values['questions.items'];
  return (
    <section id="questions" className={photo ? 'questions' : 'questions questions--plain'} aria-labelledby="questions-title">
      {photo && (
        <div className="questions__wall">
          <Photo image={photo} className="questions__photo" sizes="(max-width: 767px) 100vw, 46vw" />
          {photo.src.includes('/photos/wall-') && <LifeThing id="boots" className="questions__boots" />}
        </div>
      )}
      <div className="questions__body">
        <h2 id="questions-title">
          <Emphasis text={values['questions.title']} />
        </h2>
        <div className="questions__list">
          {items.map((item, i) => (
            <details key={i} open={i === 0}>
              <summary>
                <span>{item.q}</span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
