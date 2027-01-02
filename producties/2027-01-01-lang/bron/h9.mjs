// Hoofdstuk 9: THE MUSEUM. Scène 23 het schip (0 - 19.28), 24 het loket (19.28 - 31.1), 25 de stoel van de bewaker (31.1 - eind).
// Het vrolijkste hoofdstuk. Sissy staat aan het loket én bij de ingang; hetzelfde kaartje gaat rond en rafelt steeds verder. Het komt terug in h17.
import fs from 'node:fs';
import { p, f, g, kader, rect, line, ell, text, lerp, clamp, prog, smooth, easeIn, easeOut, INK } from '../../../assets/teken.mjs';
import * as P from '../../../assets/westies-personages.mjs';
import * as Q from '../../../assets/westies-personages2.mjs';
import * as D from '../../../assets/westies-decors.mjs';
import * as D2 from '../../../assets/westies-decors2.mjs';
import * as V from '../../../assets/westies-voorwerpen.mjs';
import * as V2 from '../../../assets/westies-voorwerpen2.mjs';
import * as T from '../../../assets/westies-titels.mjs';
const H = JSON.parse(fs.readFileSync(new URL('./tijdplan.json', import.meta.url))).hoofdstukken[8];
export const FORMAAT = [1920, 1080], DUUR = H.DUUR, STEM = H.STEM;
const sl = T.sleutels, { KW } = V;
const cam = (svg, z, cx, cy, extra = {}) => T.camera(svg, { z, cx, cy, naarX: 960, naarY: 540, ...extra });
const hob = (t, a, b) => Math.sin(prog(t, a, b) * Math.PI);
export const M = {
  lint: 2.85, knip: 5.05, rij: 7.5, trek: 12.05, uitzoom: 14.0, loket: 16.25,
  verkoop: 19.28, kassa: 19.7, ogen: 29.2, stoel: 31.1, krant: 36.3, strik: 38.0, eed: 39.75, baas: 41.85, snipper: 46.3,
};
const loop = (hoogte, s, fase) => P.STAP * (hoogte / 430) * s * fase;

// ==================== Scène 23: het schip ====================
function schip(t) { // Het hele schip, met alle vlaggetjes
  const d = D2.decorSchip({ t });
  return cam(d.achter + d.schip + d.voor, sl(t, [[0, 0.5], [M.lint, 0.56]]), sl(t, [[0, 1990], [M.lint, 1900]]), sl(t, [[0, 490], [M.lint, 480]]));
}
const schaar = (k) => [-1, 1].map((z) => g(p([[-9, 0], [9, 0], [3, -150], [-3, -150]], z < 0 ? '#d9dfe8' : '#a8b1c0', 5) + `<circle cx="${z * 20}" cy="44" r="25" fill="none" stroke="${INK}" stroke-width="20"/><circle cx="${z * 20}" cy="44" r="25" fill="none" stroke="${KW.rood}" stroke-width="10"/>`, { r: z * (4 + 24 * k) })).join('') + ell(0, 0, 7, 7, KW.goud, 4);
const juich = (t, i, a) => { const k = easeOut(prog(t, a, a + 0.25)), w = Math.sin(t * 11 + i * 2) * 14 * k; return { l: [lerp(-84, -104 + w, k), lerp(-250, -585, k)], r: [lerp(84, 104 + w, k), lerp(-250, -585, k)], handL: k > 0.4 ? 'open' : 'rust', handR: k > 0.4 ? 'open' : 'rust' }; };
function lint(t) { // De oud-marineman knipt het lint met een veel te grote schaar. De klas juicht, één jongen zwaait met een vliegtuigje
  const d = D2.decorSchip({ t }), s = 0.44, y = 900, ly = 740, X = 1290, u = t - M.knip, los = clamp(u / 0.5), dicht = t < M.knip - 0.45 ? 0.9 + Math.sin(t * 6) * 0.1 : lerp(1, 0, easeOut(prog(t, M.knip - 0.14, M.knip)));
  const paal = (x) => V.blok(x - 9, ly - 24, 18, y - ly + 24, KW.goud, 5) + ell(x, ly - 30, 14, 14, KW.goud, 5);
  const val = easeIn(los), A = 1040, B = 1560, rood = (l) => line(l, 20) + line(l, 11, KW.rood);
  const band = u < 0 ? rood([[A, ly], [X, ly + 6], [B, ly]]) + [A + 90, B - 90].map((x) => p([[x, ly + 2], [x - 26, ly - 18], [x - 26, ly + 20]], KW.rood, 4) + p([[x, ly + 2], [x + 26, ly - 18], [x + 26, ly + 20]], KW.roodS, 4)).join('')
    : rood([[A, ly], [lerp(A + 120, A + 16, val), lerp(ly + 4, ly + 70, val)], [lerp(X - 6, A + 30 + Math.sin(t * 5) * 6, val), lerp(ly + 6, y - 20, val)]]) + rood([[B, ly], [lerp(B - 120, B - 16, val), lerp(ly + 4, ly + 70, val)], [lerp(X + 6, B - 30 + Math.sin(t * 5) * 6, val), lerp(ly + 6, y - 20, val)]]);
  const kids = [0, 1, 2, 3, 4, 5].map((i) => { const x = [1085, 1150, 1215, 1375, 1445, 1515][i], a = M.knip + 0.12 + i * 0.05, sp = t > a ? Math.abs(Math.sin((t - a) * 8 + i)) * 20 : 0; return g(Q.leerling(i, { ...juich(t, i, a), ...(i === 4 && t < a ? { handR: 'greep' } : {}), kop: { look: x < X ? 0.7 : -0.7, lookY: 0.2, mond: 1, wide: 0.35, open: t > a ? 0.7 : 0, blink: T.knippert(t, i) } }), { x, y: y - 26 - sp, s: 0.36 }); }).join('');
  const na = smooth(prog(t, 5.55, 5.95)), m = P.maat(Q.bezoeker.basis?.[5] ?? { bouw: 'klein', w: 60 }, {});
  const man = g(Q.bezoeker(5, { l: t < 5.5 ? [-34, -505] : [-104, -380], handL: t < 5.5 ? 'greep' : 'rust', r: na > 0 ? [lerp(40, 66, na), lerp(-505, m.oog - 30, na)] : [40, -505], handR: na > 0.5 ? 'plat' : 'greep', voorR: na > 0.5, ky: hob(t, M.knip - 0.15, M.knip + 0.15) * 8, kop: { lookY: t < M.knip + 0.1 ? 0.9 : 0, mond: 1, brow: t < M.knip ? 0.6 : -0.2, blink: T.knipper(t, 3.6, 6.3) } }) + (t < 5.5 ? g(schaar(dicht), { x: 3, y: -470, s: 1.25, r: 180 }) : ''), { x: X, y, s });
  return cam(d.achter + d.schip + d.voor + kids + paal(A) + paal(B) + man + band, sl(t, [[M.lint, 1.55], [4.7, 1.9], [5.3, 1.9], [M.rij, 1.5]]), sl(t, [[M.lint, 1180], [4.7, 1290], [M.rij, 1260]]), sl(t, [[M.lint, 690], [4.7, 735], [5.3, 735], [M.rij, 660]]));
}
const vlagje = () => line([[0, 60], [0, -170]], 9) + line([[0, 60], [0, -170]], 4, KW.hout) + p([[4, -168], [92, -138], [4, -104]], KW.goud, 5);
function rij(t) { // De klas loopt keurig in de rij langs het schip. De laatste marcheert
  const u = t - M.rij, d = D2.decorSchip({ t }), s = 0.38, v = 0.9, dx = loop(268, s, v * u), x0 = 1900;
  const juf = g(Q.bezoeker(3, { houding: 'loop', draai: 0.8, fase: v * u, r: [100, -520 + Math.sin(u * 11) * 8], handR: 'greep', vastR: vlagje(), l: [-104, -260], kop: { look: 0.8, mond: 0.9, blink: T.knippert(t, 3) } }), { x: x0 + 250 + dx, y: 905, s: 0.44 });
  const kids = [5, 4, 3, 2, 1, 0].map((i) => {
    const X = x0 - 380 + (5 - i) * 104 + dx, fase = (v * u * 268) / 240 + i * 0.17, z = Math.sin(fase * Math.PI * 2) * 34, laatste = i === 5, kijk = i % 2 ? 0.8 : lerp(0.8, -0.4, smooth(prog(u, 1.2, 1.5)));
    return g(Q.leerling(laatste ? 3 : i === 3 ? 5 : i, { houding: 'loop', draai: 0.75, fase, l: [-92 - z * 0.3, -262 + Math.abs(z) * 0.3], r: laatste ? [64, -548] : [92 - z, -262], ...(laatste ? { handR: 'plat', voorR: true, ky: -10 } : {}), kop: { look: kijk, lookY: i === 2 ? -0.9 : 0, mond: laatste ? -0.3 : 1, brow: laatste ? 0.9 : -0.8, wide: laatste ? 0 : 0.35, blink: T.knippert(t, i + 1) } }), { x: X, y: 905 - (laatste ? Math.abs(Math.sin(fase * Math.PI * 2)) * 14 : 0), s });
  }).join('');
  return cam(d.achter + d.schip + d.voor + kids + juf, sl(t, [[M.rij, 1.5], [M.trek, 1.62]]), lerp(1830, 1830 + loop(268, s, v * 4.55), prog(u, 0, 4.55)), sl(t, [[M.rij, 655], [M.trek, 680]]));
}
// Een man probeert het hele schip mee te nemen aan een touw. Anoniem, geen lid van de bende
const DIEF = { bouw: 'gewoon', dracht: 'coltrui', jas: 'zwart', broek: 'bruin', huid: 'roze', haar: 'bruin', kapsel: 'kort', hoed: 'muts', stoppels: true, neus: 1.2, w: 62, kin: 42 };
const loketraam = (t) => { // Sissy klein in het loket
  const wuif = t > 17.3 && t < 18.9 ? Math.sin(t * 13) * 26 : 0, op = smooth(prog(t, 17.15, 17.4)) * (1 - smooth(prog(t, 18.8, 19.1)));
  return `<svg x="526" y="624" width="228" height="120" viewBox="526 624 228 120">${g(Q.sissyLoket({ benen: false, r: [lerp(80, 142, op) + wuif * 0.6, lerp(-500, -800, op)], handR: op > 0.4 ? 'open' : 'rust', l: [-100, -500], kop: { look: 0.9, mond: op > 0.3 ? 0.9 : 0, blink: T.knipper(t, 16.9) } }), { x: 640, y: 936, s: 0.3 })}</svg>` + line([[520, 748], [760, 748]], 6);
};
function trek(t) {
  const d = D2.decorSchip({ t }), s = 0.46, ruk = t < 15.1 ? Math.max(0, Math.sin((t - M.trek) * 5.2)) : 0, op = smooth(prog(t, 15.15, 15.5)), X = 1330 - ruk * 10, y = 905, groet = smooth(prog(t, 17.5, 17.8)) * (1 - smooth(prog(t, 18.9, 19.2)));
  const greep = [lerp(170, 122, op), lerp(-560, -430, op)], tx = X + greep[0] * s, ty = y + greep[1] * s;
  const kijk = sl(t, [[15.5, 0.9], [15.75, 0.9], [16.5, 0.9], [16.75, -0.9, 'snel']]);
  const man = g(P.figuur({ ...DIEF, leun: lerp(-15 - ruk * 7, 0, op), draai: t > 16.6 ? -0.5 : 0.35, l: op > 0.5 ? (groet > 0 ? [lerp(-126, -150, groet), lerp(-430, -850, groet)] : [-126, -430]) : [lerp(118, -126, op), lerp(-545, -430, op)], handL: groet > 0.4 ? 'open' : op > 0.5 ? 'rust' : 'greep', r: greep, handR: op > 0.9 ? 'rust' : 'greep', voorL: op < 0.5, kop: { look: kijk, knijp: t < 15.1 ? 0.5 + ruk * 0.4 : 0, brow: t < 15.1 ? 1 : -0.5, mond: t < 15.1 ? -0.9 : t > 17.4 ? 0.9 : -0.4, blink: T.knipper(t, 15.7, 16.5, 18.3), wallen: false } }), { x: X, y, s });
  const touw = op < 0.6 ? [[1760, 560], [tx, ty], [tx - 54, ty + 26], [tx - 70, 890], [tx + 10, 915]] : [[1760, 560], [1740, 800], [1650, 905], [1460, 918], [tx + 10, 915]], zweet = t < 15.1 ? [0, 1].map((i) => { const q = ((t * 1.6 + i * 0.5) % 1); return ell(X - 78 + i * 20 - q * 46, y - 440 + q * 50 - Math.sin(q * 3) * 30, 5, 8, '#dff1f2', 3); }).join('') : '';
  // een leerling kijkt toe en eet een ijsje
  const kind = g(Q.leerling(2, { draai: -0.4, l: [-52, -420 + Math.sin(t * 3) * 20], handL: 'greep', vastL: p([[-13, -14], [13, -14], [0, 36]], '#d9a45c', 4) + ell(0, -24, 18, 18, '#e8a296', 4), r: [84, -250], kop: { look: -0.9, blink: T.knipper(t, 13.1, 15.6), mond: 0.1, brow: t > 15.2 ? -0.9 : -0.2 } }), { x: 1560, y: 900, s: 0.38 });
  const raam = t > 15.6 ? loketraam(t) : '', z = sl(t, [[M.trek, 1.75], [M.uitzoom, 1.82], [14.35, 0.52, 'snel'], [15.5, 0.5], [16.45, 1.5], [M.verkoop, 1.72]]);
  return cam(d.achter + d.schip + d.voor + raam + line(touw, 17) + line(touw, 9, '#d9b878') + kind + man + zweet, z, sl(t, [[M.trek, 1400], [M.uitzoom, 1400], [14.35, 1940, 'snel'], [15.5, 1940], [16.45, 960], [17.4, 940], [M.verkoop, 860]]), sl(t, [[M.trek, 700], [M.uitzoom, 700], [14.35, 480, 'snel'], [15.5, 490], [16.45, 660], [M.verkoop, 690]]));
}

// ==================== Scène 24: het loket ====================
const kaart = (rafel, s = 0.62, r = 0) => g(V2.museumkaartje({ rafel, r }), { s });
const kassa = (t) => { const la = Math.max(...[M.kassa, 24.25].map((a) => sl(t, [[a, 0], [a + 0.1, 1, 'snel'], [a + 0.75, 1], [a + 1.0, 0]]))), wip = Math.max(...[M.kassa, 24.25].map((a) => (t > a ? Math.exp(-(t - a) * 7) * Math.abs(Math.sin((t - a) * 26)) * 8 : 0)));
  return g((la > 0.02 ? V.blok(-86, -46, 172, 40, '#5c3e22', 5) + p([[-96, -30 + 34 * la], [96, -30 + 34 * la], [90, -40], [-90, -40]], '#8fb07a', 5) + V.blok(-98, -32 + 34 * la, 196, 34, '#b0762e', 6) : '') + p([[-92, -44], [92, -44], [76, -150], [-76, -150]], KW.goud, 7) + f([[40, -148], [74, -148], [89, -47], [52, -47]], '#a06a1c') + V.blok(-58, -196, 116, 46, '#3c4a58', 6) + f([[-50, -190], [-20, -190], [-34, -156], [-50, -156]], '#7f9fb0') + [0, 1, 2].map((r) => [0, 1, 2, 3].map((i) => ell(-50 + i * 30, -126 + r * 28, 9, 8, r === 0 && i === 3 ? KW.rood : KW.creme, 3.5)).join('')).join(''), { x: 340, y: 652 - wip }); };
const SX = 560, SY = 1150, LADE = [-130, -512], RUIL = [872, 596], POORT = [1404, 566];
// Eén ronde: ruil (geld tegen kaartje), lopen, afgeven bij de ingang, terug naar het loket, gladstrijken
const RONDE = [
  { wie: 1, hoogte: 440, s: 0.85, ruil: M.kassa, loop: [20.55, 21.5], geef: 21.85, heen: [20.75, 21.35], terug: [22.35, 22.75], rafel: 0 },
  { wie: 4, hoogte: 430, s: 0.85, ruil: 24.25, loop: [24.5, 24.95], geef: 25.15, heen: [24.5, 24.85], terug: [25.45, 25.75], rafel: 0.45 },
  { wie: 0, hoogte: 360, s: 0.9, ruil: 28.12, loop: [99, 100], geef: 99, heen: [99, 100], terug: [99, 100], rafel: 1 },
];
const strijkijzer = () => p([[-74, 0], [70, 0], [34, -38], [-40, -52], [-70, -46]], '#8d97aa', 6) + f([[10, -42], [32, -36], [62, -4], [-10, -4]], '#4a5268') + line([[-50, -50], [-44, -84], [26, -80], [22, -42]], 17) + line([[-50, -50], [-44, -84], [26, -80], [22, -42]], 8, '#3a3848');
function loket(t) {
  const d = D2.decorLoket({ t }), i = t < 23.72 ? 0 : t < 26.9 ? 1 : 2, R = RONDE[i], [h0, h1] = R.heen, [b0, b1] = R.terug;
  const pan = smooth(prog(t, h0, h1)) * (1 - smooth(prog(t, b0, b1))), cx = lerp(sl(t, [[19.28, 640], [20.2, 660], [25.9, 640], [27.0, 600], [28.0, 690], [M.ogen, 720]]), 1420, pan), z = lerp(sl(t, [[19.28, 1.24], [20.5, 1.28], [22.8, 1.45], [23.6, 1.45], [24.0, 1.28], [25.75, 1.45], [27.0, 1.6], [28.0, 1.5], [M.ogen, 1.6]]), 1.34, pan), cy = lerp(sl(t, [[19.28, 480], [22.8, 480], [25.8, 470], [27.0, 450], [M.ogen, 440]]), 490, pan), bijPoort = cx > 1030;
  const ruil = t >= R.ruil, rafelNu = R.rafel;
  // --- Sissy achter het raam ---
  const naarRuil = smooth(prog(t, R.ruil - 0.32, R.ruil - 0.02)) * (1 - smooth(prog(t, R.ruil + 0.22, R.ruil + 0.5))), strijk = i === 0 ? prog(t, 22.75, 22.95) * (1 - prog(t, 23.55, 23.7)) : i === 1 ? prog(t, 25.75, 25.95) * (1 - prog(t, 26.85, 26.9)) : 0;
  const ijzer = i === 1 && t > 25.5, zx = Math.sin(t * (ijzer ? 9 : 12)) * (ijzer ? 62 : 46), toon = i === 2 ? smooth(prog(t, 26.9, 27.2)) * (1 - smooth(prog(t, 27.7, 27.85))) : 0;
  const rR = strijk > 0.5 ? [lerp(60, zx + 46, strijk), ijzer ? -578 : -500] : toon > 0 ? [lerp(70, 128, toon), lerp(-510, -745, toon)] : [lerp(90, (RUIL[0] - 14 - SX), naarRuil), lerp(-512, RUIL[1] - SY, naarRuil)];
  const kijkS = pan > 0.1 ? 0.9 : strijk > 0.5 ? 0 : toon > 0.3 ? 0.9 : naarRuil > 0.2 ? 0.9 : i === 2 && t > 28.5 ? 0 : 0.5;
  const vastR = toon > 0.05 || (i === 2 && !ruil) || (naarRuil > 0.02 && !ruil) ? g(kaart(rafelNu, 0.62, -6), { x: 20, y: -22 }) : ruil && t < R.ruil + 0.5 ? g(V2.biljet(), { s: 0.55, x: -10, y: -14 }) : '';
  const SQ = { l: strijk > 0.5 ? [-96, -498] : LADE, r: rR, handL: 'plat', handR: strijk > 0.5 && !ijzer ? 'plat' : 'greep', vastR, draai: naarRuil * 0.35, leun: naarRuil * 7, kr: toon * 6, kop: { look: kijkS, lookY: strijk > 0.5 ? 1 : toon > 0.3 ? -0.2 : 0, mond: naarRuil > 0.2 || (i === 2 && t > 28.4) ? 1 : 0.2, wide: strijk > 0.5 ? 0 : 0.35, brow: i === 2 && t > 28.4 ? -1 : -0.7, lid: strijk > 0.5 ? 0.2 : 0, blink: T.knipper(t, 20.2, 23.3, 26.4, 28.75) } };
  const sis = bijPoort ? '' : g(Q.sissyLoket(SQ), { x: SX, y: SY });
  const sisVoor = bijPoort ? '' : (strijk > 0.5 ? g(kaart(rafelNu, 0.95, 0), { x: SX + 4, y: 664, sy: 0.62 }) : '') + g(Q.sissyLoket({ ...SQ, vastR: strijk > 0.5 && ijzer ? g(strijkijzer(), { x: 8, y: 76, s: 0.9 }) : vastR, deel: 'voor', rand: -780 }), { x: SX, y: SY });
  // --- Sissy bij de ingang: dezelfde vrouw, tegelijk ---
  const gp = smooth(prog(t, R.geef - 0.3, R.geef)), heeft = t > R.geef + 0.04, intrek = smooth(prog(t, R.geef + 0.1, R.geef + 0.4)), PX = 1610, PY = 1060, ps = 0.92;
  const poort = bijPoort ? g(Q.sissyLoket({ draai: -0.35, l: [lerp(-90, lerp((POORT[0] + 16 - PX) / ps, -112, intrek), gp), lerp(-470, lerp((POORT[1] - PY) / ps, -545, intrek), gp)], handL: 'greep', vastL: heeft ? g(kaart(rafelNu + 0.1, 0.62, 8), { x: -16, y: -24 }) : '', r: [96, -470], kop: { look: heeft ? sl(t, [[R.geef + 0.3, -0.8], [R.geef + 0.42, 0, 'snel']]) : -0.9, mond: 1, wide: 0.35, brow: -0.7, blink: T.knipper(t, 21.6, 25.05) } }), { x: PX, y: PY, s: ps }) : '';
  // --- De bezoeker ---
  const [l0, l1] = R.loop, lk = prog(t, l0, l1), W0 = 1128, W1 = 1262, loopt = lk > 0 && lk < 1, kom = prog(t, R.ruil - 0.53, R.ruil - 0.2), weg = prog(t, R.geef + 0.3, R.geef + 1.0), gaat = weg > 0, x = lerp(lerp(W0 + 400, W0, kom), W1, lk) + weg * 460, y = 1062, wijs = (q) => [(q[0] - x) / R.s, (q[1] - y) / R.s];
  const biedt = smooth(prog(t, R.ruil - 0.3, R.ruil - 0.04)) * (1 - smooth(prog(t, R.ruil + 0.1, R.ruil + 0.42))), geeft = smooth(prog(t, l1, R.geef - 0.04)) * (1 - smooth(prog(t, R.geef + 0.08, R.geef + 0.35)));
  const binnen = i < 2 || t > 27.55 || t < 26.9, schrik = i === 2 && t > 28.55, bk = [-86, -560], bij = wijs([RUIL[0] + 14, RUIL[1]]), hl = [lerp(bk[0], bij[0], biedt), lerp(bk[1], bij[1], biedt)];
  const gast = binnen ? g(Q.bezoeker(R.wie, { ...(loopt || gaat || (kom > 0 && kom < 1) ? { houding: 'loop', fase: (Math.abs(x - W0) / (P.STAP * (R.hoogte / 430) * R.s)) } : {}), draai: lk > 0 ? 0.7 : schrik ? -0.15 : -0.55,
    l: lk > 0 ? [-120, -430] : hl, handL: lk > 0 ? 'rust' : 'greep', vastL: lk > 0 ? '' : ruil ? g(kaart(rafelNu, 0.62, 4), { x: -14, y: -24 }) : g(V2.biljet(), { s: 0.6, y: -14 }),
    r: lk > 0 ? (geeft > 0 || !heeft ? [lerp(118, wijs([POORT[0] - 14, POORT[1]])[0], geeft), lerp(-500, wijs(POORT)[1], geeft)] : [126, -430]) : [124, -430], handR: lk > 0 && !heeft ? 'greep' : 'rust', vastR: lk > 0 && !heeft ? g(kaart(rafelNu, 0.62, -4), { x: 14, y: -24 }) : '',
    kop: { look: lk > 0 ? 0.9 : schrik ? (t > 28.95 ? -0.9 : -0.3) : -0.8, lookY: !lk && ruil && biedt < 0.4 && !(t > 28.95) ? 0.9 : 0, mond: schrik ? -0.6 : 0.9, brow: schrik ? -1 : -0.2, wide: schrik ? 0.55 : 0.3, blink: T.knipper(t, 19.5, 24.1, 28.3) } }), { x, y, s: R.s }) : '';
  // een snipper valt van het kaartje
  const sn = prog(t, 28.5, 29.2), snip = i === 2 && sn > 0 && sn < 1 ? g(p([[-12, -9], [13, -7], [9, 10], [-11, 7]], '#dcc9a0', 4), { x: x - 88 + Math.sin(sn * 8) * 16, y: 590 + sn * sn * 420, r: sn * 300 }) : '';
  return cam(d.achter + sis + d.loket + kassa(t) + sisVoor + (gaat ? gast : '') + poort + d.voor + (gaat ? '' : gast) + snip, z, cx, cy);
}
function ogen(t) { // Remember Sissy
  const u = t - M.ogen, op = sl(t, [[M.ogen, 0.55], [29.55, 1], [30.35, 1], [30.9, 0]]), af = smooth(prog(t, 30.3, 30.8));
  const bg = rect(-100, -100, 2120, 1300, '#3a2a3c') + [0, 1, 2, 3].map((i) => line([[-100, 130 + i * 260], [2020, 130 + i * 260]], 9, '#553c50')).join('') + D.gloed(960, 400, 900, 'warm', 0.7);
  const marine = (s) => P.STOF.petrol.reduce((q, c, i) => q.split(c).join(P.STOF.marine[i]), s);
  return cam(bg + g(marine(Q.nahoofd('sissy', { look: sl(t, [[29.5, 0.8], [29.65, 0, 'snel']]), lookY: 0, mond: lerp(0.3, 1, smooth(prog(t, 29.6, 30.0))), brow: -0.2, liftR: smooth(prog(t, 29.9, 30.1)), liftL: 0, blink: T.knipper(t, 30.3), kr: af * -2 })), { x: 900, y: 800, s: 0.86 }) +
    g(P.losseArm({ wie: 'pak', lijn: 0.7, van: 62, hand: 'greep', vast: g(V2.museumkaartje({ rafel: 1, r: -8 }), { x: -12, y: -40, s: 0.95 }) }), { x: 1410, y: lerp(1260, 560, op), s: 1.75 }), 1.02 + u * 0.045, 960, 530);
}

// ==================== Scène 25: de bewaker die nooit komt ====================
const spin = (t) => g([-1, 1].map((z) => [0, 1, 2].map((i) => line([[0, 0], [z * (15 + i * 3), -10 + i * 8 + Math.sin(t * 9 + i) * 2], [z * (22 + i * 3), 4 + i * 9]], 3)).join('')).join('') + ell(0, 0, 10, 12, INK) + ell(0, 11, 7, 7, INK), {});
const rooster = (inh) => inh;
function stoel(t) { // Een envelop wordt op de stoel gelegd. De enige die er iets mee doet, is een spin
  const d = D2.decorBewaker({ t }), S = D2.STOEL_G, leg = 33.35, k = easeOut(prog(t, 32.7, leg)), weg = easeIn(prog(t, 33.6, 34.1)), ex = lerp(1720, 960, k), ey = lerp(500, 612, k) - hob(t, 32.7, leg) * 30;
  const hx = ex + 118 + weg * 820, hy = ey + 6 - weg * 90, zak = sl(t, [[34.4, 0], [35.6, 1]]), sy = lerp(300, 548, zak) + Math.sin(t * 2) * 4;
  const env = t > 32.7 ? g(V2.envelop(), { x: ex, y: ey, s: 0.85, r: lerp(8, -5, k) }) : '', arm = t > 32.7 && weg < 1 ? g(P.losseArm({ wie: 'pak', lijn: 0.8, van: -12, knik: -1, hand: 'greep' }), { x: hx, y: hy, s: 1.3 }) : '';
  const draad = t > 34.3 ? line([[905, 250], [905, sy]], 2.5, '#d9dfe8') + g(spin(t), { x: 905, y: sy, s: 0.9 }) : '';
  return cam(rooster(d.achter) + env + draad + arm, sl(t, [[M.stoel, 1.02], [32.7, 1.14], [34.0, 1.3], [M.krant, 2.0]]), sl(t, [[M.stoel, 900], [M.krant, 960]]), sl(t, [[M.stoel, 500], [33.4, 530], [M.krant, 590]]));
}
const BEWAKER = { bouw: 'dik', dracht: 'hemd', jas: ['#8fa6bd', '#536a82', '#b9cbdc'], das: 'marine', onder: 'marine', broek: 'marine', huid: 'licht', haar: 'rood', kapsel: 'kort', hoed: 'post', hoedkleur: 'marine', snor: 'borstel', w: 66, kin: 46, rond: 1 };
function krant(t) { // Dezelfde man op zijn werkdag: in het park met een krant
  const d = D2.decorPark({ t }), zak = sl(t, [[36.65, 0], [36.95, 1], [37.6, 1], [37.85, 0]]), X = 700, Y = 1000, s = 0.9, ky = lerp(-690, -470, zak), m = { houding: 'zit', zitH: 250 };
  const mw = (e = {}) => P.figuur({ ...BEWAKER, ...m, l: [-128, ky + 14], r: [128, ky + 14], handL: 'greep', handR: 'greep', kop: { look: sl(t, [[36.95, 0], [37.05, -0.9, 'snel'], [37.3, -0.9], [37.4, 0.9, 'snel']]), mond: 0.9, lid: 0.3, blink: T.knipper(t, 37.25) }, ...e }), man = g(mw() + g(V2.krant(), { y: ky, s: 0.72 }) + mw({ deel: 'voor', rand: -1000 }), { x: X, y: Y, s });
  const duif = g(V.duif({ i: 1, pik: Math.max(0, Math.sin(t * 6)) }), { x: 1010, y: 925, s: 1.1, sx: -1 });
  return cam(d.achter + g(V2.klapstoel(), { x: X, y: Y, s: 0.98 }) + man + duif, 1.28 + (t - M.krant) * 0.04, 800, 600);
}
function strik(t) { // Een cadeautje: er komt een strik om
  const u = t - M.strik, d = D2.decorBewaker({ t }), lk = easeOut(prog(u, 0.25, 0.7)), st = sl(t, [[M.strik + 0.75, 0], [M.strik + 1.1, 1, 'veer']]), hup = hob(u, 0.72, 1.0) * 10;
  const E = g(V2.envelop() + (lk > 0 ? line([[-114, -38], [lerp(-114, 114, lk), -38]], 20) + line([[-114, -38], [lerp(-114, 114, lk), -38]], 11, KW.rood) + line([[-92, -64], [-92, lerp(-64, 64, lk)]], 20) + line([[-92, -64], [-92, lerp(-64, 64, lk)]], 11, KW.rood) : '') + (st > 0.02 ? g(p([[0, 0], [-62, -34], [-66, 26]], KW.rood, 6) + p([[0, 0], [62, -34], [66, 26]], KW.roodS, 6) + p([[-4, 4], [-34, 58], [-10, 62], [4, 10]], KW.rood, 5) + p([[4, 4], [34, 58], [12, 62], [-4, 10]], KW.roodS, 5) + ell(0, 0, 15, 15, KW.rood, 6), { x: -92, y: -38, s: st * 0.85 }) : ''), { x: 960, y: 612 - hup, s: 0.85, r: -5 });
  const zit = g(spin(t), { x: 905, y: 548 - hob(u, 0.2, 0.6) * 20 - prog(u, 0.25, 0.9) * 260, s: 0.9 });
  return cam(d.achter + line([[905, 250], [905, 540 - prog(u, 0.25, 0.9) * 260]], 2.5, '#d9dfe8') + E + zit, 2.15 + u * 0.1, 960, 598);
}
function eed(t) { // Dezelfde man zweert de waarheid te spreken. Zijn ogen weten beter
  const u = t - M.eed, d = D.decorD({}), G = D.GETUIGE_D, op = sl(t, [[M.eed, 0.5], [M.eed + 0.3, 1]]), zweet = prog(u, 1.15, 1.85);
  const man = g(P.figuur({ ...BEWAKER, hoed: undefined, dracht: 'pak', jas: 'camel', das: 'groen', onder: 'wit', broek: 'camel', benen: false, l: [lerp(-130, -166, op), lerp(-500, -800, op)], handL: 'open', r: [74, -440], handR: 'plat', kop: { look: sl(t, [[40.55, 0], [40.7, 0.95, 'snel'], [41.15, 0.95], [41.3, -0.95, 'snel']]), brow: u > 0.8 ? -0.8 : 0.3, mond: u > 0.8 ? 0.4 : -0.2, blink: T.knipper(t, 40.2, 41.05) } }), { x: G.x, y: 960, s: 0.72 });
  return cam(d.achter + d.balie + man + d.stoel + (zweet > 0 && zweet < 1 ? ell(G.x + 50, 395 + zweet * 60, 6, 10, '#dff1f2', 3) : ''), 1.75 + u * 0.12, G.x - 20, 500);
}
// De directeur maakt de geldkist open. Eigen klein kantoor, want zo'n decor is er niet
const DIR = { bouw: 'gewoon', dracht: 'pak', jas: 'petrol', vest: 'mosterd', das: 'wijn', onder: 'wit', broek: 'petrol', huid: 'midden', haar: 'grijs', kapsel: 'kort', bril: true, snor: 'borstel', w: 60, kin: 36 };
const kantoor = () => rect(-400, -400, 2720, 1500, '#8fa3a8') + Array.from({ length: 9 }, (_, i) => V2.vak(-380 + i * 320, -400, 50, 1400, '#a6b7ba', '#6a7d84', 5)).join('') + [420, 1500].map((x) => ell(x, 330, 118, 118, '#c9d3d4', 8) + ell(x, 330, 90, 90, '#8fd0d8', 7) + f([[x - 86, 350], [x + 86, 350], [x + 60, 396], [x, 418], [x - 60, 396]], '#3f7f8e')).join('') + line([[-400, 120], [2320, 120]], 24) + line([[-400, 120], [2320, 120]], 12, '#c9515a');
function baas(t) { // Hij schudt de kist leeg. Er valt precies één kaartje uit
  const u = t - M.baas, om = sl(t, [[42.55, 0], [43.0, 1]]), sch = t > 43.1 && t < 44.35 ? Math.sin((t - 43.1) * 24) * 14 : 0, terug = sl(t, [[45.2, 0], [45.6, 1]]), X = 960, Y = 1010, s = 0.9;
  const kx = 0, ky = lerp(-470, -640, om) + sch * 0.6 + terug * 120, val = prog(t, 44.15, 44.75), q = easeIn(val);
  const kist = g(g(V2.geldkist({ geld: false, open: 1 }), { y: 90 }), { x: X, y: Y + ky * s, r: om * 180 * (1 - terug) + terug * 180 * 0 + sch * 0.3, s: 0.72 });
  const Z = { houding: 'zit', zitH: 290 }, lx = 118, man = (e = {}) => g(P.figuur({ ...DIR, ...Z, l: [-lx, ky + 6], r: [lx, ky + 6], handL: 'greep', handR: 'greep', kr: sch * 0.15, ky: val >= 1 ? 8 : 0, kop: { look: 0, lookY: t < 42.5 ? 1 : val > 0.2 ? 1 : 0.2, wide: val >= 1 && t < 45.3 ? 0.6 : 0, brow: t > 42.2 ? -0.9 : 0.1, mond: t > 42.2 ? -0.7 : 0.2, lid: t > 45.4 ? 0.4 : 0, blink: T.knipper(t, 42.3, 45.1, 45.9) }, ...e }), { x: X, y: Y, s });
  const blad = V2.vak(330, 690, 1260, 500, '#8a5436', '#4f2a20', 8) + p([[290, 660], [1630, 660], [1660, 712], [260, 712]], '#c98a52', 8);
  const kaartje = val > 0 ? g(V2.museumkaartje({ rafel: 1 }), { x: X + Math.sin(val * 7) * 50 * (1 - val), y: lerp(520, 686, q), s: 0.7, sy: lerp(1, 0.5, q), r: lerp(-30, -4, val) }) : '';
  return cam(kantoor() + man() + blad + kaartje + kist + man({ deel: 'voor', rand: -900 }), sl(t, [[M.baas, 1.15], [43.0, 1.25], [44.6, 1.45], [M.snipper, 1.6]]), 960, sl(t, [[M.baas, 480], [43.0, 450], [44.6, 480], [M.snipper, 490]]));
}
function snipper(t) { // Het laatste hoekje valt eraf
  const u = t - M.snipper, los = prog(u, 0.55, 1.15), tik = sl(t, [[M.snipper, 0], [46.7, 1], [46.85, 0.6], [47.0, 1], [47.35, 0]]);
  const bg = rect(-100, -100, 2120, 1300, '#c98a52') + [150, 420, 700, 900].map((y, i) => line([[-60, y], [1980, y + 14 * (i % 2 ? 1 : -1)]], 6, '#a86a3c')).join('') + f([[1300, -100], [2020, -100], [2020, 1200], [1000, 1200]], '#8a5436', 0.45);
  const hoek = p([[-13, -10], [12, -12], [14, 9], [-9, 12]], '#dcc9a0', 2.2);
  return cam(bg + f(V.veelhoek(975, 590, 480, 20, 0, 200), INK, 0.25) + g(P.dun(V2.museumkaartje({ rafel: 1, r: -5 }), 0.6) + g(hoek, { x: 82 + los * 34, y: -30 + Math.sin(los * 3) * -14 + los * 26, r: los * 130 }), { x: 950, y: 490, s: 4.1, r: hob(t, 46.66, 46.9) * 1.5 }) + g(P.losseArm({ wie: 'kaart', lijn: 0.5, van: 28, hand: 'wijs' }), { x: lerp(2250, 1480, tik), y: lerp(760, 470, tik), s: 2.1 }), 1 + u * 0.05, 960, 540);
}

const SHOTS = [[M.lint, schip], [M.rij, lint], [M.trek, rij], [M.verkoop, trek], [M.ogen, loket], [M.stoel, ogen], [M.krant, stoel], [M.strik, krant], [M.eed, strik], [M.baas, eed], [M.snipper, baas], [Infinity, snipper]];
export const frame = (t) => kader(V2.veilig(SHOTS.find(([tot]) => t < tot)[1](t) + D.VIGNET + T.hoofdstuktitel(t, H.hoofdstuk, H.titel) + T.ondertitel(t, H.regels)), D.DEFS_WEST, FORMAAT);
