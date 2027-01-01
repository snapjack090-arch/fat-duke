// Thumbnail van de lange video: THEY BOTH WON, 1280x720.
// Opnieuw maken, vanuit de hoofdmap van het project:
//   node producties/2026-12-31/bron/thumbnail.mjs [uitvoer.png] [breedte]
// Zonder argumenten schrijft dit producties/2026-12-31/thumbnail.png op 1280 breed.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INK, p, f, line, ell, g, rect, kader, text } from '../../../assets/teken.mjs';
import * as Q from '../../../assets/spoor-personages2.mjs';
import * as D from '../../../assets/spoor-decors.mjs';
import * as D2 from '../../../assets/spoor-decors2.mjs';
import * as V from '../../../assets/spoor-voorwerpen.mjs';
import * as V2 from '../../../assets/spoor-voorwerpen2.mjs';

export const FORMAAT = [1280, 720], DUUR = 1;
const TAFEL = 606, MIDDEN = 640; // achterrand van het blad; midden van de hoed
const naar = (X, Y, s) => ([x, y]) => [(x - X) / s, (y - Y) / s];

// Achtergrond: het kantoor, donker gezet, met een harde lichtbundel op de hoed
const kantoor = g(D.decorA({ boeken: 3, bord: false, hoed: false, klok: [12, 15] }).achter, { x: -170, y: -60, s: 0.84 });
const licht = rect(0, 0, 1280, 720, '#120a24', 0.76) + D.stralen(MIDDEN, 470, '#ffc65e', 0.1, 20, 6) +
  f([[560, -10], [720, -10], [960, TAFEL + 30], [320, TAFEL + 30]], '#ffd97a', 0.16) + f([[605, -10], [675, -10], [800, TAFEL + 30], [480, TAFEL + 30]], '#fff0b8', 0.52);

// Fisk en Ramsey, allebei met de binnenste hand omhoog
const F = { x: 236, y: 1232, s: 1.12 }, R = { x: 1052, y: 1674, s: 1.27 };
const fisk = g(Q.fiskX({ steek: true, draai: 0.25, r: naar(F.x, F.y, F.s)([512, 268]), handR: 'open', l: [-240, -250], handL: 'rust', kop: { look: 0.5, blij: 0.9, mond: 1, wide: 0.7 } }), F);
const ramsey = g(Q.ramseyX({ draai: -0.25, l: naar(R.x, R.y, R.s)([786, 268]), handL: 'open', r: [150, -560], handR: 'rust', kop: { grijs: 0.8, look: -0.5, trek: 0.8, mond: 1, wide: 0.5 } }), R);

// Het bureau met de hoed als stembus
const blad = p([[-20, TAFEL], [1300, TAFEL], [1340, 676], [-60, 676]], '#9a5630', 8) + f([[60, TAFEL + 8], [1220, TAFEL + 8], [1250, 668], [30, 668]], '#2f6148') +
  f([[400, TAFEL + 8], [880, TAFEL + 8], [960, 668], [320, 668]], '#6fae7c') + p([[-60, 676], [1340, 676], [1340, 740], [-60, 740]], '#5a2f1c', 8) + line([[-20, 690], [1300, 690]], 5, '#9a5630');
const wit = (svg) => svg.replaceAll(V.K.papier, '#fffdf0'); // de briefjes vangen het felste licht
const brief = (x, y, r, i, s = 0.9) => g(wit(V2.stembriefje({ i, kleur: i % 2 ? 'groen' : 'rood' })), { x, y, r, s });
const HS = 1.5, HY = TAFEL + 36 - 92 * HS; // rand van de hoed
const inHoed = [[-92, -18, -34], [88, -20, 32], [-50, -46, -14], [52, -48, 16], [2, -62, 3]].map(([x, y, r], i) => brief(MIDDEN + x, HY + y, r, i)).join('');
const hoed = f([[MIDDEN - 130, TAFEL + 30], [MIDDEN + 130, TAFEL + 30], [MIDDEN + 170, TAFEL + 46], [MIDDEN - 150, TAFEL + 46]], INK, 0.45) + inHoed + g(V.strohoed({ om: true, n: 0 }), { x: MIDDEN, y: HY, s: HS });
const los = g(V2.stembriefje({ i: 6 }), { x: 440, y: 646, r: -70, s: 0.6, sy: 0.7 }) + g(V2.stembriefje({ i: 7, kleur: 'groen' }), { x: 838, y: 644, r: 64, s: 0.6, sy: 0.7 });

const titel = text('THEY BOTH WON', 640, 174, 184, { fill: '#ffd24a', sw: 30, ls: 4 });

export const frame = () => kader(D2.veilig(kantoor + licht + fisk + ramsey + blad + los + hoed + titel, FORMAAT), D2.DEFS_SPOOR2, FORMAAT);

// Rechtstreeks gestart: renderen met de gewone tekenmotor van de studio
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const hier = path.dirname(fileURLToPath(import.meta.url)), uit = path.resolve(process.argv[2] ?? path.join(hier, '..', 'thumbnail.png')), breedte = Number(process.argv[3] ?? 1280);
  const tijdelijk = fs.mkdtempSync(path.join(os.tmpdir(), 'thumbnail-'));
  execFileSync(process.execPath, [path.join(hier, '../../../studio/render.mjs'), 'beeld', fileURLToPath(import.meta.url), tijdelijk, String(breedte / 1280), '0'], { stdio: 'inherit' });
  fs.copyFileSync(path.join(tijdelijk, 't0.00.png'), uit);
  fs.rmSync(tijdelijk, { recursive: true });
  console.log(`${uit} (${breedte} breed)`);
}
