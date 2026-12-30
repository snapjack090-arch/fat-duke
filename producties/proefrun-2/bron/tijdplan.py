# Maakt tijdplan.json: starttijd per stemregel en lengte per hoofdstuk. Draaien: python3 tijdplan.py
import json, re, pathlib
hier = pathlib.Path(__file__).parent
duur = json.load(open(hier / 'stem/kort/duren.json'))
script = (hier.parent / 'script-video.md').read_text()
tekst = {}
for rij in script.splitlines():
    if not rij.startswith('|'): continue
    for c in rij.split('|'):
        d = re.split(r'\((\d+)\)\s*', c.strip())
        for i in range(1, len(d), 2): tekst[int(d[i])] = d[i+1].strip()
assert sorted(tekst) == list(range(1, 89))
titels = ["CLEOPATRA'S FRENCH", 'NINE A DAY', 'THE MAN WITH THE MEDAL', 'FRANCE VS. NEWTON', 'OBJECTION!', 'THE WITNESS', 'OLD BOOKS']
# (aanloop, [stilte na elke regel; de laatste is de uitloop])
plan = [
 (1.2, [.6,1.5,1.6,.5,2.0,.4,1.0,.8,1.5,.9,1.2,1.6]),
 (1.0, [.8,.5,1.2,.8,.8,1.8,.6,1.5,.5,.6,1.3,1.5]),
 (2.0, [.8,.6,1.0,1.0,.7,2.2,.6,1.4,1.8,1.2,2.4]),
 (1.0, [.4,.8,.4,.4,1.8,.6,1.8,1.6,.8,.8,2.0,1.6,2.0]),
 (0.8, [.4,.6,.5,1.2,.4,1.4,.4,.4,.7,2.4,.5,.8,2.4,2.8]),
 (1.6, [.4,.9,.6,1.8,.6,.5,.6,.8,.8,2.4,.9,.6,.9,2.6]),
 (1.2, [.6,.7,2.2,.6,.5,2.2,1.4,1.4,1.4,2.2,2.8,3.6]),
]
STILTE = 0.80  # schaalfactor voor alle stiltes, om op de gewenste lengte uit te komen
hfd, n, totaal = [], 1, 0.0
for h, (lead, rust) in enumerate(plan):
    t, regels = lead, []
    for r in rust:
        regels.append({'nr': n, 'start': round(t, 3), 'duur': duur[n-1], 'eind': round(t + duur[n-1], 3), 'tekst': tekst[n]})
        t += duur[n-1] + r * STILTE; n += 1
    d = round(t * 24) / 24
    hfd.append({'hoofdstuk': h+1, 'titel': titels[h], 'eersteRegel': regels[0]['nr'], 'DUUR': d, 'globaleStart': round(totaal, 3), 'STEM': [r['start'] for r in regels], 'regels': regels})
    totaal += d
assert n == 89
json.dump({'totaal': round(totaal, 3), 'hoofdstukken': hfd}, open(hier / 'tijdplan.json', 'w'), indent=1)
print(totaal, [h['DUUR'] for h in hfd])
