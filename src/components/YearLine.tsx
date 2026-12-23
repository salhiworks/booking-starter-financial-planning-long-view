import { useCallback, useEffect, useLayoutEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import type { SiteImage } from '@profitstudio/booking-engine';
import life from '../assets/life.svg';
import { RIDGE, RIDGE_STEP } from '../content/ridge';
import { STOPS } from '../content/stops';
import { Photo } from './Photo';

export interface Answer {
  text: string;
  note: string;
}

interface YearLineProps {
  photo: SiteImage;
  answers: readonly Answer[];
  index: number;
  /** Say each new answer aloud (screen readers), once the visitor has moved the line. */
  live: boolean;
  /** `chosen` is false only while the line draws itself at the start. */
  onChange: (index: number, chosen: boolean) => void;
}

const WIDE = 1440;
const HILL = { top: 195, height: 445 };
const FIRST: number = STOPS[0].x;
const LAST: number = STOPS[STOPS.length - 1].x;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The height of the hill's edge at x, in drawing units. */
function ridgeAt(x: number): number {
  const i = clamp(Math.floor(x / RIDGE_STEP), 0, RIDGE.length - 2);
  const t = clamp(x / RIDGE_STEP - i, 0, 1);
  return RIDGE[i] * (1 - t) + RIDGE[i + 1] * t;
}

/** A value each stop has, in between the stops. */
function between(x: number, of: (stop: number) => number): number {
  if (x <= FIRST) return of(0);
  for (let i = 1; i < STOPS.length; i++) {
    const [a, b] = [STOPS[i - 1], STOPS[i]];
    if (x <= b.x) {
      const t = (x - a.x) / (b.x - a.x);
      const s = t * t * (3 - 2 * t);
      return of(i - 1) + (of(i) - of(i - 1)) * s;
    }
  }
  return of(STOPS.length - 1);
}

const nearest = (x: number, key: 'x' | 'at') => STOPS.reduce((best, s, i) => (Math.abs(s[key] - x) < Math.abs(STOPS[best][key] - x) ? i : best), 0);

const CUT = `M0 ${(RIDGE[0] - HILL.top) / HILL.height}${RIDGE.map((y, i) => `L${((i * RIDGE_STEP) / WIDE).toFixed(4)} ${((y - HILL.top) / HILL.height).toFixed(4)}`).join('')}L1 1L0 1Z`;

/**
 * One line of years: a pen drawing that stands on the edge of a photographed hill. A pole slides along it from
 * sooner to later, the drawing is inked as far as the pole, and the flag carries the answer to the headline.
 * Wide screens show the whole line. On narrow ones the line is longer than the screen and is pulled past the pole.
 * Drag the pole, press a drawing, use the two buttons or the arrow keys (a real range input).
 */
export function YearLine({ photo, answers, index, live, onChange }: YearLineProps) {
  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const inked = useRef<HTMLDivElement>(null);
  const inkedInner = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const flag = useRef<HTMLDivElement>(null);
  /** For every stop: how far the flag's left edge is from the pole, and its top, in px. */
  const flies = useRef<{ dx: number; top: number }[]>([]);
  const pos = useRef<number>(reduced() ? STOPS[index].x : FIRST);
  const shown = useRef(index);
  const frame = useRef(0);
  const change = useRef(onChange);
  useEffect(() => {
    change.current = onChange;
  }, [onChange]);

  /** Works out where the flag flies at every stop: inside the window, and never over the headline. */
  const plan = useCallback(() => {
    const [r, s, f] = [root.current, scene.current, flag.current];
    if (!r || !s || !f) return;
    const box = r.getBoundingClientRect();
    const top = s.offsetTop;
    const unit = s.offsetWidth / WIDE;
    const [w, h] = [f.offsetWidth, f.offsetHeight];
    const edge = parseFloat(getComputedStyle(r).getPropertyValue('--edge-px')) || 20;
    const title = r.parentElement?.querySelector('h1');
    const range = document.createRange();
    if (title) range.selectNodeContents(title);
    const letters = title ? parseFloat(getComputedStyle(title).fontSize) : 0;
    const lines = title ? [...range.getClientRects()].map((l) => ({ left: l.left - box.left, right: l.right - box.left, bottom: l.bottom - box.top - top })) : [];
    flies.current = STOPS.map((stop) => {
      const x = stop.x * unit - ((stop.x - FIRST) / (LAST - FIRST)) * Math.max(0, s.offsetWidth - r.clientWidth);
      const beside = stop.beside !== null && x + w <= r.clientWidth - edge;
      const left = clamp(x - (beside ? 1.5 : stop.left * w), edge, Math.max(edge, r.clientWidth - edge - w, x + 1.5 - w));
      const words = lines.filter((l) => l.right > left - 10 && l.left < left + w + 10).map((l) => l.bottom);
      return { dx: left - x, top: Math.max((beside ? stop.beside : stop.y) * unit - h, ...words.map((y) => y - letters * 0.02)) };
    });
  }, []);

  /** Puts everything where `pos` says. Transforms only. */
  const place = useCallback(() => {
    const [r, s, f] = [root.current, scene.current, flag.current];
    if (!r || !s || !f || !mark.current || !inked.current || !inkedInner.current || !flies.current.length) return;
    const sceneWidth = s.offsetWidth;
    const unit = sceneWidth / WIDE;
    const x = pos.current;
    const pan = -((x - FIRST) / (LAST - FIRST)) * Math.max(0, sceneWidth - r.clientWidth);
    const y = ridgeAt(x) * unit;
    const flagTop = between(x, (i) => flies.current[i].top);
    s.style.transform = `translate3d(${pan}px,0,0)`;
    inked.current.style.transform = `translate3d(${x * unit - sceneWidth}px,0,0)`;
    inkedInner.current.style.transform = `translate3d(${sceneWidth - x * unit}px,0,0)`;
    mark.current.style.transform = `translate3d(${x * unit + pan}px,${y}px,0)`;
    f.style.transform = `translate3d(${between(x, (i) => flies.current[i].dx)}px,${flagTop - y}px,0)`;
    r.style.setProperty('--pole', Math.max(1, y - flagTop - f.offsetHeight / 2).toFixed(1));
  }, []);

  const moveTo = useCallback(
    (x: number, chosen: boolean) => {
      pos.current = clamp(x, FIRST, LAST);
      const now = nearest(pos.current, 'x');
      if (now !== shown.current) {
        shown.current = now;
        change.current(now, chosen);
      }
      place();
    },
    [place],
  );

  const glide = useCallback(
    (to: number, chosen: boolean, ms = 520) => {
      cancelAnimationFrame(frame.current);
      if (reduced() || ms === 0) {
        moveTo(to, chosen);
        return;
      }
      const from = pos.current;
      let start = 0;
      const step = (time: number) => {
        start ||= time;
        const t = Math.min(1, (time - start) / ms);
        moveTo(from + (to - from) * (1 - (1 - t) ** 3), chosen);
        if (t < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [moveTo],
  );

  const go = useCallback(
    (i: number) => {
      const to = clamp(i, 0, STOPS.length - 1);
      glide(STOPS[to].x, true);
      change.current(to, true);
      shown.current = to;
    },
    [glide],
  );

  // The first time: the pen runs from the first thing to the one the page opens on.
  const opening = useRef(index);
  useEffect(() => {
    if (!reduced()) glide(STOPS[opening.current].x, false, 1000);
    const current = frame;
    return () => cancelAnimationFrame(current.current);
  }, [glide]);

  // The flag is as wide as the longest answer; the hill as wide as the window; the headline as long as the owner likes.
  useLayoutEffect(() => {
    const settle = () => {
      plan();
      place();
    };
    settle();
    const watch = new ResizeObserver(settle);
    const title = root.current?.parentElement?.querySelector('h1');
    for (const el of [root.current, flag.current, title]) if (el) watch.observe(el);
    return () => watch.disconnect();
  }, [plan, place, answers]);

  const drag = useRef<{ id: number; startX: number; from: number; onMark: boolean; moved: boolean } | null>(null);
  const measure = () => {
    const width = root.current?.clientWidth ?? 1;
    const sceneWidth = scene.current?.offsetWidth ?? 1;
    return { width, sceneWidth, unit: sceneWidth / WIDE, pans: sceneWidth > width + 1 };
  };
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    cancelAnimationFrame(frame.current);
    drag.current = { id: e.pointerId, startX: e.clientX, from: pos.current, onMark: (e.target as Element).closest('.life__mark') !== null, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) < 5) return;
    d.moved = true;
    const { width, sceneWidth, unit, pans } = measure();
    // Narrow screens: holding the pole takes you along the line, holding the hill pulls the line past the pole.
    if (!pans) moveTo(d.from + dx / unit, true);
    else if (d.onMark) moveTo(d.from + (dx / (width * 0.62)) * (LAST - FIRST), true);
    else moveTo(d.from - (dx / Math.max(1, sceneWidth - width)) * (LAST - FIRST), true);
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (e.type === 'pointercancel' || d.moved) {
      go(nearest(pos.current, 'x'));
      return;
    }
    if (d.onMark || !scene.current) return;
    const { unit } = measure();
    go(nearest((e.clientX - scene.current.getBoundingClientRect().left) / unit, 'at'));
  };

  const answer = answers[index];
  return (
    <div className="life" ref={root}>
      <div className="life__scene" ref={scene}>
        <svg className="life__defs" width="0" height="0" aria-hidden="true" focusable="false">
          <clipPath id="hill-cut" clipPathUnits="objectBoundingBox">
            <path d={CUT} />
          </clipPath>
        </svg>
        {photo.src ? <Photo image={photo} className="life__hill" sizes="(max-width: 767px) 600px, (max-width: 1179px) 1180px, 100vw" priority /> : <div className="life__hill life__hill--plain" />}
        <svg className="life__tint" viewBox="0 -60 1440 480" aria-hidden="true" focusable="false">
          {STOPS.map((s, i) => (
            <path key={s.id} d={s.tint} className={i === index ? 'is-on' : undefined} />
          ))}
        </svg>
        <img className="life__pen life__pen--later" src={life} alt="" width={1440} height={480} />
        <div className="life__inked" ref={inked}>
          <div ref={inkedInner}>
            <img className="life__pen" src={life} alt="" width={1440} height={480} />
          </div>
        </div>
      </div>
      <div className="life__grab" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
        <input
          type="range"
          className="life__range"
          min={0}
          max={STOPS.length - 1}
          step={1}
          value={index}
          aria-label="Along the years, from sooner to later"
          aria-valuetext={`${answer.text} ${answer.note}`}
          onChange={(e) => go(Number(e.target.value))}
        />
        <div className="life__mark" ref={mark}>
          <span className="life__pole" aria-hidden="true" />
          <div className="life__flag" ref={flag} aria-live={live ? 'polite' : 'off'}>
            {answers.map((a, i) => (
              <span className="life__answer life__answer--size" key={i} aria-hidden="true">
                <span>{a.text}</span>
                <small>{a.note}</small>
              </span>
            ))}
            <p className="life__answer">
              <span>{answer.text}</span>
              {answer.note && <small>{answer.note}</small>}
            </p>
          </div>
          <span className="life__bead" aria-hidden="true">
            <svg viewBox="0 0 44 44" width="44" height="44" focusable="false">
              <path d="M17.5 15.5 11 22l6.5 6.5M26.5 15.5 33 22l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
      <button type="button" className="life__step life__step--sooner" onClick={() => go(index - 1)} disabled={index === 0}>
        <span aria-hidden="true">←</span> Sooner
      </button>
      <button type="button" className="life__step life__step--later" onClick={() => go(index + 1)} disabled={index === STOPS.length - 1}>
        Later <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
