# Maakt tijdplan.json: per hoofdstuk de duur en de starttijd (binnen het hoofdstuk) van elke stemregel.
# Draaien: python3 tijdplan.py
import json, re, pathlib
hier = pathlib.Path(__file__).parent
duur = json.load(open(hier / 'stem/kort/duren.json'))
script = (hier.parent / 'script-video.md').read_text()
tekst, titels, scenes, nr_h = {}, [], {}, 0
for rij in script.splitlines():
    k = re.match(r'## Hoofdstuk (\d+): (.+)', rij)
    if k: nr_h = int(k[1]); titels.append(k[2].strip())
    if not rij.startswith('|') or not nr_h: continue
    cellen = [c.strip() for c in rij.split('|')]
    if len(cellen) < 9 or not cellen[1].isdigit(): continue
    d = re.split(r'\((\d+)\)\s*', cellen[7])
    for i in range(1, len(d), 2):
        tekst[int(d[i])] = d[i+1].strip(); scenes[int(d[i])] = (nr_h, int(cellen[1]))
assert sorted(tekst) == list(range(1, 298)) and len(titels) == 22

DOEL = 1110.0          # 18 minuten en 30 seconden
ZIN, SCENE = 0.55, 1.5 # basisstilte na een zin, en na de laatste zin van een scene
AANLOOP, UITLOOP = 1.4, 1.8
# Vaste stilte na een regel voor een beeldgrap, reactie of stilte uit het script (seconden)
NA = {
 1:.7, 2:1.3, 3:1.9, 4:1.0, 5:1.9, 6:2.6, 7:1.1, 8:3.6, 9:1.6, 10:1.4, 11:1.6, 12:3.4,
 13:.9, 14:1.4, 15:2.4, 16:1.0, 17:1.1, 18:4.6, 19:1.0, 20:4.8, 21:1.0, 22:4.4, 23:1.1, 24:1.6, 25:3.6,
 29:2.0, 32:1.8, 35:1.8, 37:2.6, 38:2.2, 50:2.6, 53:2.4, 57:2.2, 63:1.4, 64:2.0, 65:2.6, 67:2.4,
 69:1.6, 78:2.6, 81:2.4, 85:2.2, 88:5.0, 89:2.6, 91:2.4, 94:2.0, 98:1.8, 101:1.8, 102:5.0, 105:2.4,
 107:2.6, 111:2.0, 116:3.6, 120:2.6, 123:2.0, 126:2.4, 129:3.6, 133:2.8, 140:2.6, 143:2.6, 146:3.0,
 152:2.4, 155:2.2, 159:3.0, 161:1.6, 162:2.0, 166:2.4, 167:3.0, 168:4.0, 170:3.0, 171:2.0, 173:3.0,
 177:1.8, 178:2.0, 181:2.6, 185:1.4, 187:3.6, 194:2.4, 198:2.4, 202:3.0, 208:2.0, 213:3.0, 216:2.6,
 223:1.6, 229:3.0, 233:1.6, 236:2.6, 241:1.6, 242:2.6, 248:2.0, 254:2.4, 259:2.6, 262:3.4, 266:2.4,
 269:3.0, 272:4.0, 276:2.6, 279:2.0, 280:2.6, 283:2.2, 287:3.0, 288:1.2, 290:1.6, 291:2.8, 292:2.4,
 293:1.8, 295:3.0, 296:3.4, 297:6.0,
}
n_regels = len(duur)
basis = {n: (SCENE if n == 297 or scenes[n][1] != scenes.get(n + 1, (0, 0))[1] else ZIN) for n in range(1, 298)}
vast = sum(duur) + 22 * (AANLOOP + UITLOOP)
# Hoofdstuk 1 en 2 houden precies hun eigen stiltes; de rest wordt geschaald tot het doel
eigen = {n: NA.get(n, basis[n]) for n in range(1, 298)}
laatste = {max(n for n in scenes if scenes[n][0] == h) for h in range(1, 23)}
rust = lambda n: 0 if n in laatste else eigen[n]  # na de laatste regel komt de uitloop
slot = {h: max(n for n in scenes if scenes[n][0] == h) for h in range(1, 23)}
uit = {h: max(UITLOOP, eigen[slot[h]]) for h in slot}
extra = sum(uit.values()) - 22 * UITLOOP
schaal = (DOEL - vast - extra - sum(rust(n) for n in range(1, 26))) / sum(rust(n) for n in range(26, 298))
hfd, totaal = [], 0.0
for h in range(1, 23):
    regels, t = [], AANLOOP
    for n in [n for n in range(1, 298) if scenes[n][0] == h]:
        regels.append({'nr': n, 'scene': scenes[n][1], 'start': round(t, 3), 'duur': duur[n-1], 'eind': round(t + duur[n-1], 3), 'tekst': tekst[n]})
        t += duur[n-1] + rust(n) * (1 if h <= 2 else schaal)
    D = round((t + uit[h]) * 24) / 24
    hfd.append({'hoofdstuk': h, 'titel': titels[h-1], 'eersteRegel': regels[0]['nr'], 'DUUR': D, 'globaleStart': round(totaal, 3), 'STEM': [r['start'] for r in regels], 'regels': regels})
    totaal += D
json.dump({'totaal': round(totaal, 3), 'hoofdstukken': hfd}, open(hier / 'tijdplan.json', 'w'), indent=1, ensure_ascii=False)
print('schaal', round(schaal, 2), 'totaal', round(totaal, 1), 's =', round(totaal / 60, 2), 'min')
for h in hfd: print(h['hoofdstuk'], h['titel'], h['eersteRegel'], len(h['regels']), round(h['DUUR'], 3))
