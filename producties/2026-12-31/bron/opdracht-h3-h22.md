# Opdracht voor hoofdstuk 3 tot en met 22

De eigenaar heeft op 31 december 2026 groen licht gegeven om na hoofdstuk 1 en 2 door te werken. Het werk is verdeeld over losse cloudsessies ("runs"), omdat het niet in één gebruiksblok past. Er is niemand om vragen aan te stellen: kies zelf verstandig en meld je keuzes in `verslag.md`.

## Wie doet wat
| Run | Werk |
|---|---|
| A | Alleen het ontbrekende ontwerp voor de hele video. Geen hoofdstukken. |
| B | Hoofdstuk 3 tot en met 9 |
| C | Hoofdstuk 10 tot en met 16 |
| D | Hoofdstuk 17 tot en met 22, daarna alles wat nog openstaat en de controle van de hele video |

Doe eerst je eigen deel. Is dat af, neem dan het laagste hoofdstuk dat in `voortgang.md` nog openstaat, behalve als een ander hoofdstuk van dat deel in de laatste 60 minuten nog is gecommit: dan is een andere run daar bezig. Ontbreekt een ontwerp dat je nodig hebt, maak dat dan eerst.

## Elke run
1. `git fetch origin claude/spoorwegoorlog && git checkout -B claude/spoorwegoorlog origin/claude/spoorwegoorlog`. Zorg voor ffmpeg en voer in `studio/` uit: `npm ci --ignore-scripts`.
2. Lees CLAUDE.md, `.claude/agents/animator.md`, `voortgang.md`, `script-video.md`, `bron/ontwerp-gids*.md`, `bron/tijdplan.json` en `verslag.md`. Bekijk beelden uit `proef-h1-h2.mp4`: dat is het niveau en de stijl voor de rest.
3. Gebruik de agent `animator`. Zeg tegen elke animator dat die eerst `.claude/agents/animator.md` en de ontwerpgidsen uit de werkmap leest. Hooguit twee animators tegelijk, elk met een eigen hoofdstuk en een eigen submap voor proefbeelden.
4. Commit en push na elk ontwerp en elk hoofdstuk, met eerst `git pull --rebase`. Vink het hoofdstuk af in `voortgang.md`. Zo gaat er niets verloren als de limiet bereikt is.
5. Alleen pushen naar `claude/spoorwegoorlog`. Geen pull request, niets publiceren, geen betaalde diensten, geen persoonlijke gegevens (de repository is openbaar).

De stem, het script en het tijdplan zijn klaar. Voer `studio/stem.mjs` niet uit en verander geen gesproken tekst. Websites en huggingface.co zijn niet nodig; omzeil geen netwerkblokkade.

## Run A: ontwerp
Twee animators tegelijk, elk met eigen bestanden. Bestaande exports niet breken.
- **Personages** in `assets/spoor-personages2.mjs`, uitleg in `bron/ontwerp-gids-personages2.md`: Barnard, Peckham, Shearman, Hoffman, de sheriff, de jonge advocaat met strohoed, Gould en Van Valkenburg helemaal uitgewerkt, de kleine nepagent, Morgans advocaat, de makelaar, de cafébaas, de advocaat met de duimen in zijn vest, de rechter in Rochester, en herhaalbare groepen Ramsey-mannen en Erie-mannen (staan, lopen, rennen, duwen).
- **Decors en voorwerpen** in `assets/spoor-decors2.mjs` en `assets/spoor-voorwerpen2.mjs`, uitleg in `bron/ontwerp-gids-decors2.md`: C, D, G, H, I, J, L, het politiebureau en de nachtstraat bij B, de werkplaats en draaischijf bij F, de groene en grijze variant van E, en alle terugkerende voorwerpen uit het script (stapel bevelen die groeit, strohoed, kaartspel, telegraafdraad, frog, rode en groene locomotief van opzij en van voren, stoomboot, reddingsboot, stembriefjes). Loop alle 84 scènes na, zodat er later niets ontbreekt. Ontbrekende geluidseffecten in `assets/spoor-muziek2.mjs`.

Render bladen, bekijk ze zelf met de Read-tool op volle grootte en laat verbeteren wat minder is dan het proefstuk: herkenbare silhouetten, goede verhoudingen, geen losse ledematen, geen lange stijve armen. Test of een heel decor laten overvloeien de tekenmotor niet laat vastlopen; anders harde wissels.

## Hoofdstukken (run B, C en D)
- Per hoofdstuk een nieuwe animator die `bron/hN.mjs` en `bron/geluid-hN.mjs` maakt volgens de scènetabel en het tijdplan. Stem met `eerste` = het eerste regelnummer van het hoofdstuk.
- Ondertiteling in de spelling van `script-video.md`, nooit de klankspelling uit `regels.json`.
- Echte animatie: handelen, reageren, van houding wisselen, twee tot vier shots per scène, camerabeweging. Hooguit ongeveer 5 seconden zonder nieuwe pose, beweging of snede, behalve waar het script stilte vraagt.
- Volg de aanwijzingen onderaan het script. Geen verzonnen leesbare brieven, citaten, namen of getallen in beeld.
- Renderen: `CRF=24 node studio/lang.mjs producties/2026-12-31 4 --alleen N`.
- Controleer elk hoofdstuk zelf op de mp4: minstens elke 2 seconden een beeld en rond elke snede. Let op losse ledematen, tekst buiten beeld of over gezichten, spelfouten, lege of stilstaande beelden en personages die anders ogen dan in eerdere hoofdstukken. Elke stemregel aanwezig, in volgorde, zonder overlap, minstens 10 dB boven de rest. Hooguit twee herstelrondes per hoofdstuk; meld wat overblijft.

## Slot (run D)
Render alle 22 hoofdstukken en plak ze (`node studio/lang.mjs producties/2026-12-31 4`). Controleer lengte (minstens 15 minuten), -14 LUFS, gelijk lopen van beeld en geluid aan het eind, sprongen in volume tussen hoofdstukken en elke overgang. De video zelf is te groot voor GitHub; de eigenaar maakt hem op de pc uit dezelfde broncode. Werk `verslag.md` bij: wat af is, wat niet, eigen keuzes om na te kijken, bronnen en licenties, drie Engelse titels, beschrijving met hoofdstuktijden, tags en een thumbnail (`thumbnail.png`, 1280x720).
