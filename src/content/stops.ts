/**
 * Where the marker stops on the line, in the units of the drawing (1440 across).
 *   x     the pole, just after the thing it belongs to      at   the middle of that thing (a press near it moves the pole there)
 *   y     the lower edge of the flag                        left how much of the flag hangs to the left of the pole
 *   beside the same edge when there is room for the flag to hang to the right of the pole instead
 *   tint  the brand colour behind the pen drawing, a little out of register like a cheap print
 */
export const STOPS = [
  { id: 'house', x: 262, at: 135, y: 104, beside: 176, left: 0.5, tint: 'M31 231L55 184L72 174L189 168L209 174L224 216L217 219L217 298L41 309L41 229Z' },
  { id: 'boots', x: 470, at: 370, y: 166, beside: null, left: 0.5, tint: 'M413 219L443 219L438 258L435 299L399 299L400 290L415 279L415 258ZM369 231L387 231L402 236L400 250L394 250L394 296L358 296L359 287L376 279ZM334 247L358 247L352 275L352 295L321 295L323 287L336 280ZM305 265L321 265L318 283L319 294L291 294L292 288L305 283Z' },
  { id: 'bicycle', x: 762, at: 617, y: 150, beside: null, left: 0.95, tint: 'M515 219L564 219L558 268L516 268ZM664 242L705 241L704 283L665 283ZM513 188L541 191L571 202L571 217L544 218L519 212L508 201Z' },
  { id: 'hammock', x: 1122, at: 945, y: 30, beside: null, left: 0.3, tint: 'M820 194L846 218L890 222L941 206L1025 149L980 219L935 250L902 255L868 247L840 222ZM949 162L977 162L1011 136L997 169L966 192L940 202Z' },
  { id: 'bench', x: 1398, at: 1272, y: 34, beside: null, left: 1, tint: 'M1226 142L1322 138L1307 168L1218 173ZM1182 190L1276 187L1307 184L1276 195L1182 198ZM1331 51L1346 50L1339 64ZM1313 78L1325 72L1327 85ZM1354 71L1367 78L1350 85Z' },
] as const;

export type StopId = (typeof STOPS)[number]['id'];
