/**
 * The outlines of the four hills in the two ridge photographs, farthest first: heights in thousandths of the
 * picture, read every 8 % across (and at the right edge). The names of the meetings are set along them.
 */
const CRESTS = {
  wide: [
    [302, 297, 290, 284, 294, 306, 317, 326, 335, 342, 346, 346, 344, 343],
    [482, 472, 466, 456, 447, 442, 440, 439, 427, 414, 410, 417, 424, 428],
    [584, 574, 565, 560, 562, 567, 576, 586, 596, 605, 616, 624, 629, 628],
    [785, 773, 765, 756, 748, 738, 727, 717, 710, 707, 706, 709, 719, 723],
  ],
  tall: [
    [266, 262, 259, 259, 261, 265, 270, 275, 280, 286, 292, 297, 302, 304],
    [447, 442, 436, 430, 425, 422, 416, 409, 404, 400, 394, 390, 388, 388],
    [547, 546, 548, 550, 553, 557, 563, 570, 575, 581, 586, 590, 597, 598],
    [779, 773, 767, 760, 757, 752, 747, 744, 740, 736, 734, 732, 728, 728],
  ],
} as const;

/** One outline as an SVG path in a picture `w` by `h`, lifted by `lift` so that letters stand just above the hill. */
export function crest(which: keyof typeof CRESTS, hill: number, w: number, h: number, lift = 0): string {
  const ys = CRESTS[which][hill];
  const p = ys.map((y, i) => [i === ys.length - 1 ? w : i * 0.08 * w, (y / 1000) * h - lift]);
  const at = (i: number) => p[Math.min(p.length - 1, Math.max(0, i))];
  let d = `M${p[0][0]} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map((n) => n.toFixed(1)).join(' ')}`;
  }
  return d;
}
