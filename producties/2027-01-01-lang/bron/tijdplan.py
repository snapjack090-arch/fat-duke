# Maakt tijdplan.json: per hoofdstuk de duur en de starttijd (binnen het hoofdstuk) van elke stemregel.
# Draaien: python3 tijdplan.py
import json, re, pathlib
hier = pathlib.Path(__file__).parent
duur = json.load(open(hier / 'stem/kort/duren.json'))
script = (hier.parent / 'script-video.md').read_text(encoding='utf-8')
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
N, H = len(duur), len(titels)
assert sorted(tekst) == list(range(1, N + 1))

DOEL = 1170.0          # 19 minuten en 30 seconden
ZIN, SCENE = 0.55, 1.8 # basisstilte na een zin, en na de laatste zin van een scene (daar valt een effect in)
AANLOOP, UITLOOP = 1.4, 1.8
# Vaste stilte na een regel in hoofdstuk 1 en 2 voor een beeldgrap of reactie (seconden)
NA = {5: 1.2, 7: 3.6, 9: 1.2, 12: 1.6, 13: 3.0, 17: 1.6, 18: 2.4, 19: 2.6, 22: 1.0, 25: 2.6}
laatste = {h: max(n for n in scenes if scenes[n][0] == h) for h in range(1, H + 1)}
eigen = {n: NA.get(n, SCENE if n == N or scenes[n][1] != scenes[n + 1][1] else ZIN) for n in range(1, N + 1)}
rust = {n: 0 if n == laatste[scenes[n][0]] else eigen[n] for n in eigen}
uit = {h: max(UITLOOP, eigen[laatste[h]]) for h in laatste}
# Hoofdstuk 1 en 2 houden hun eigen stiltes; de rest wordt geschaald tot het doel
vast = sum(duur) + H * AANLOOP + sum(uit.values()) + sum(rust[n] for n in rust if scenes[n][0] <= 2)
schaal = (DOEL - vast) / sum(rust[n] for n in rust if scenes[n][0] > 2)
hfd, totaal = [], 0.0
for h in range(1, H + 1):
    regels, t = [], AANLOOP
    for n in [n for n in range(1, N + 1) if scenes[n][0] == h]:
        regels.append({'nr': n, 'scene': scenes[n][1], 'start': round(t, 3), 'duur': duur[n-1], 'eind': round(t + duur[n-1], 3), 'tekst': tekst[n]})
        t += duur[n-1] + rust[n] * (1 if h <= 2 else schaal)
    D = round((t + uit[h]) * 24) / 24
    hfd.append({'hoofdstuk': h, 'titel': titels[h-1], 'eersteRegel': regels[0]['nr'], 'DUUR': D, 'globaleStart': round(totaal, 3), 'STEM': [r['start'] for r in regels], 'regels': regels})
    totaal += D
json.dump({'totaal': round(totaal, 3), 'hoofdstukken': hfd}, open(hier / 'tijdplan.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print('schaal', round(schaal, 2), 'totaal', round(totaal, 1), 's =', round(totaal / 60, 2), 'min')
for x in hfd: print(x['hoofdstuk'], x['titel'], x['eersteRegel'], len(x['regels']), round(x['DUUR'], 3))
