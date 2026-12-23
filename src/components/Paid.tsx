import type { SiteValues } from '../lib/content';

/** How the firm is paid, in two sentences, as large as they fit: the ground under the hill. */
export function Paid({ values }: { values: SiteValues }) {
  return (
    <section id="paid" className="paid" aria-labelledby="paid-title">
      <h2 id="paid-title" className="paid__title">
        <span>{values['paid.first']}</span> <span>{values['paid.second']}</span>
      </h2>
      <div className="paid__more">
        {values['paid.text'] && <p>{values['paid.text']}</p>}
        <a className="link" href="#fees">
          See every fee
        </a>
      </div>
    </section>
  );
}
