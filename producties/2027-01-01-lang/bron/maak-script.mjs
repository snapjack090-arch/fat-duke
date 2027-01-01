// Maakt uit bron/verhaal.txt: script-video.md, script-lezen.md en bron/regels.json. Zo blijven die altijd gelijk.
// Gebruik: node producties/2027-01-01-lang/bron/maak-script.mjs
// verhaal.txt: "# BEDRIJF", "## TITEL | doel", "@ locatie | personages | actie | camera | geluid", daarna één stemregel per regel.
import fs from 'node:fs';
import path from 'node:path';
const hier = import.meta.dirname, map = path.dirname(hier);
const kop = fs.readFileSync(path.join(hier, 'kop.md'), 'utf8').replace(/\r/g, '');
const tel = (s) => s.split(/\s+/).filter((w) => /\w/.test(w)).length;
// Alleen voor de stem: spelling zoals de naam klinkt. Ondertitels en script houden de echte spelling.
const KLANK = { Spillane: 'Spill Lane', Castellano: 'Castelano', DeMeo: 'DeMayo', McElroy: 'Mackelroy', Schlesinger: 'Schlessinjer' };
const klank = (r) => r.replace(/\b(Spillane|Castellano|DeMeo|McElroy|Schlesinger)/g, (n) => KLANK[n]);
const acts = [], regels = [];
let h, s, nrH = 0, nrS = 0;
for (const r of fs.readFileSync(path.join(hier, 'verhaal.txt'), 'utf8').split(/\r?\n/)) {
  if (!r.trim()) continue;
  if (r.startsWith('## ')) { const [titel, doel] = r.slice(3).split(' | '); h = { nr: ++nrH, titel, doel, scenes: [] }; acts.at(-1).h.push(h); }
  else if (r.startsWith('# ')) acts.push({ titel: r.slice(2), h: [] });
  else if (r.startsWith('@ ')) {
    const d = r.slice(2).split(' | ');
    if (d.length !== 5) throw new Error(`scène met ${d.length} velden: ${r.slice(0, 60)}`);
    s = { nr: ++nrS, d, regels: [] }; h.scenes.push(s);
  } else {
    if (tel(r) > 20) throw new Error(`te lang (${tel(r)}): ${r}`);
    if (/[0-9|]/.test(r)) throw new Error(`cijfer of streep in stemregel: ${r}`);
    regels.push(r.trim()); s.regels.push([regels.length, r.trim()]);
  }
}
const tekstH = (x) => x.scenes.flatMap((y) => y.regels);
const woorden = tel(regels.join(' ')), W = 147 / 60;
let md = kop.replace('{WOORDEN}', woorden).replace('{REGELS}', regels.length).replace('{HOOFDSTUKKEN}', nrH).replace('{BEDRIJVEN}', acts.length).replace('{MINUTEN}', (woorden / 147).toFixed(1).replace('.', ','));
let lees = `# Leesversie: They Jailed a Gangster for the Wrong Murder\n\n${woorden} woorden. Dit is alles wat de stem zegt.\n`;
acts.forEach((a, i) => {
  md += `\n# BEDRIJF ${i + 1}: ${a.titel}\n`; lees += `\n# ACT ${i + 1}: ${a.titel}\n`;
  for (const x of a.h) {
    const t = tekstH(x), w = tel(t.map((y) => y[1]).join(' '));
    md += `\n## Hoofdstuk ${x.nr}: ${x.titel}\nRegels ${t[0][0]}-${t.at(-1)[0]}, ${w} woorden, ongeveer ${Math.round(w / W)} s.\n**Doel:** ${x.doel}.\n\n| Scène | Duur (s) | Locatie | Personages | Actie | Camera | Gesproken tekst | Geluid |\n|---|---|---|---|---|---|---|---|\n`;
    for (const y of x.scenes) md += `| ${y.nr} | ${Math.round(tel(y.regels.map((z) => z[1]).join(' ')) / W)} | ${y.d[0]} | ${y.d[1]} | ${y.d[2]} | ${y.d[3]} | ${y.regels.map(([n, z]) => `(${n}) ${z}`).join(' ')} | ${y.d[4]} |\n`;
    lees += `\n## ${x.nr}. ${x.titel}\n\n${t.map((y) => y[1]).join(' ')}\n`;
  }
});
fs.writeFileSync(path.join(map, 'script-video.md'), md);
fs.writeFileSync(path.join(map, 'script-lezen.md'), lees);
fs.writeFileSync(path.join(hier, 'regels.json'), JSON.stringify({ voice: 'am_fenrir', speed: 1.08, lines: regels.map(klank) }, null, 1));
console.log(`${woorden} woorden, ${regels.length} regels, ${nrH} hoofdstukken, ${nrS} scènes, ${(woorden / 147).toFixed(1)} min`);
for (const a of acts) for (const x of a.h) console.log(x.nr, x.titel, tel(tekstH(x).map((y) => y[1]).join(' ')));
const dubbel = regels.filter((r, i) => regels.indexOf(r) !== i);
if (dubbel.length) console.log('DUBBEL:', dubbel);
