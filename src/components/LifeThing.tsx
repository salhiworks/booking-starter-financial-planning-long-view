import type { CSSProperties } from 'react';
import life from '../assets/life.svg';

/** The part of the drawing (1440 by 480, from 60 above the line) that holds each thing. */
const PARTS = {
  house: [22, 0, 222, 392],
  boots: [286, 250, 172, 128],
  bicycle: [490, 214, 252, 172],
  hammock: [782, 40, 326, 316],
  bench: [1168, 72, 218, 214],
} as const;

/** One thing from the line of years, on its own and large. Decoration: what it means is always said in words beside it. */
export function LifeThing({ id, className }: { id: keyof typeof PARTS; className?: string }) {
  const [x, y, w, h] = PARTS[id];
  return (
    <span className={`life-thing ${className ?? ''}`} style={{ '--x': x, '--y': y, '--w': w, '--h': h } as CSSProperties} aria-hidden="true">
      <img src={life} alt="" width={1440} height={480} loading="lazy" />
    </span>
  );
}
