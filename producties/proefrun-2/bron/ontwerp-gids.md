# Gids voor de hoofdstukken (lees dit helemaal)

## Werkwijze per hoofdstuk N
1. Lees `.claude/agents/animator.md`, `CLAUDE.md`, `../script-video.md` (jouw hoofdstuk en "Aanwijzingen voor de animator"), dit bestand en `tijdplan.json`.
2. Voorbeeldcode per locatie staat in `bron/ontwerp.mjs`. Bij twijfel over een export: lees de broncode in `assets/vrain-*.mjs`.
3. Maak `bron/hN.mjs` en `bron/geluid-hN.mjs`. Beide vanaf tijd 0.
   - `hN.mjs` exporteert `FORMAAT=[1920,1080]`, `DUUR` en `STEM` precies uit `tijdplan.json` (lees het JSON-bestand in, verander het niet), en `frame(t)`.
   - `geluid-hN.mjs` exporteert `maak(uit)`; gebruik `VrainMix`, het thema `muziek(N, ...)`, effecten, en als LAATSTE vóór `schrijf()`: `m.stem(hier + '/stem/kort', STEM, { eerste: n })`. Er mag geen "LET OP" verschijnen.
   - Hoofdstuktitel in de eerste 2,4 s met `T.hoofdstuktitel(t, N, titel)`. Let op dat die band niet het belangrijkste beeld verbergt terwijl de eerste zin iets toont.
   - Ondertiteling: `T.ondertitel(t, REGELS)`, altijd bovenop, buiten de camera.
4. Eerst losse beelden: `node studio/render.mjs beeld producties/proefrun-2/bron/hN.mjs producties/proefrun-2/delen/hN-beelden 0.5 t1 t2 ...` (minstens elke 2 s), bekijk ze met Read (contactvellen met ffmpeg) en verbeter.
5. Render: `cd <repo> && node studio/maak.mjs producties/proefrun-2/bron/hN.mjs producties/proefrun-2/bron/geluid-hN.mjs producties/proefrun-2/delen/hN.mp4 4 > producties/proefrun-2/delen/hN.log 2>&1` in de achtergrond; wacht tot het klaar is.
6. Controleer de mp4: beeld elke 2 s in contactvellen, ffprobe (1920x1080, 24 fps, geluid), de log op "LET OP" en de stemmarge.
7. Commit of push niet. Verander niets aan `tijdplan.json`, `studio/`, oude producties, andere hoofdstukken. Gedeelde bestanden in `assets/vrain-*.mjs` alleen uitbreiden of een echte fout herstellen, zonder het gedrag te veranderen dat eerdere hoofdstukken gebruiken; meld elke wijziging.

## Eisen
- Echte animatie: personages handelen, reageren, wisselen van houding; wisselende shots (totaal, halftotaal, close-up), camerabeweging en sneden. Geen diavoorstelling. Hooguit ongeveer 5 s zonder nieuwe pose, beweging of snede, behalve de bewuste stiltes in het script.
- Stiltes in het tijdplan zijn voor reacties en grappen in beeld: vul ze met handeling die bij het script past.
- Geen losse ledematen, niets buiten beeld, niets over gezichten, geen leesbare brieftekst. Ondertiteling onderin moet vrij leesbaar zijn (gezichten en handelingen erboven).
- Alle tekst in beeld Engels en foutloos. Personages houden dezelfde kleding en verhoudingen als in het ontwerp.

## Onderdelen (rapport van de ontwerper)

**Basisrecept**
```js
import { g, kader, rect } from '../../../assets/teken.mjs';
import * as P from '../../../assets/vrain-personages.mjs';
import * as D from '../../../assets/vrain-decors.mjs';
import * as V from '../../../assets/vrain-voorwerpen.mjs';
import * as T from '../../../assets/vrain-titels.mjs';
export const frame = (t) => kader(scene(t) + D.VIGNET + T.hoofdstuktitel(t, 1, "CLEOPATRA'S FRENCH") + T.ondertitel(t, REGELS), D.DEFS_VRAIN, FORMAAT);
```
`D.DEFS_VRAIN` is verplicht (bevat `#vignet`); gebruik de oude `DEFS` niet erbij. Laagvolgorde: `d.achter`, personage, `d.meubel`, voorwerpen, `d.voor`, `D.VIGNET`, titels. `g(svg,{x,y,s,sx,sy,r,op})`; figuren en voorwerpen staan rond eigen (0,0), omhoog is negatief.

### vrain-personages.mjs
Oorsprong: op de grond tussen de voeten. Houding P voor `vrain, chasles, faugere, cleopatra, caesarion, newton, alexander, lazarus`:
- `l`,`r`: [x,y] greep van linker/rechterhand in beeld (figuureenheden); weglaten = hangen/zwaaien/op knieën. `handL/R`: rust, greep, wijs, open, schrijf, plat. `vastL/R`: svg in de hand (oorsprong greep, draait niet mee), bv. `g(V.ganzenveer(),{r:25})`. `hrL/R`, `buigL/R` (-1..1), `duimL/R` (1/-1).
- `draai` -1..1, `leun`, `kr` (hoofdkanteling), `kx`,`ky`, `adem`; `houding`: sta/zit (`zitH`)/loop (`fase`,`richting`); `benen:false`; `voorL/R`, `armAchterL/R`; `achter`, `tussen`, `kop`.
- kop: `look` -1..1, `lookY` 0..1, `blink`, `wide`, `knijp`, `lid`, `brow` (-1..1, 1=frons), `liftL/R`, `mond` -1..1, `open`. Lazarus: geen wenkbrauwen/mond. Alexander: alleen look, blink.
- Lopen: `STAP=380` eenheden per fase 0..1 bij heup 430; `x = x0 + 380*(H/430)*schaal*fase`, `draai: 0.8` (rechts) of `-0.8`.

| functie | extra | hoogte | H |
|---|---|---|---|
| vrain(P) | oud, hoed, veer (standaard aan), baard (Galileo-vermomming), pruik (Cleopatra-vermomming), dik 0..1 | 1040 | 440 |
| chasles(P) | medaille:false, medY | 1020 | 420 |
| faugere(P) | kop.kin 0..1 | 1170 | 500 |
| cleopatra(P) | standaard kop.lid 0.42 (verveeld) | 1020 | 440 |
| caesarion(P) | tas, koffer (MARSEILLE, rechterhand) | 580 | 200 |
| newton(P) | kop.pruik 0..1 (zakt), kop.bol (kauwen) | 660 | 214 |
| newtonSilhouet(P,kleur) | silhouet voor het doek | 660 | 214 |
| alexander(P) | zonder benen, achter tafel | 1140 | 440 |
| lazarus(P) | zwaaien r:[190,-900±30], handR:'open'; zittend [190,-760] | 1000 | 430 |

Schaal ten voeten uit `s` 0.72-0.8 (voeten y 1000-1050), kinderen 0.8-0.95, achter tafel 1.02-1.12, close-ups via `T.camera`.
`P.aanTafel(fig, P, {x,y,s}, meubel, tafelY=784)` tekent figuur, meubel, onderarmen; voorwerpen op tafel bij `meubel`. Werkende waarden:
- A: cleopatra `{l:[-40,-462],handL:'plat',r:[130,-480],handR:'schrijf',vastR:veer}`, `{x:820,y:1330,s:1.12}`
- B: vrain `{l:[-60,-510],r:[130,-530]}`, `{x:740,y:1330,s:1.02}`
- C: chasles `{l:[-70,-480],r:[90,-480]}`, `{x:960,y:1310,s:1.05}`; brief vasthouden l:[-40,-560], r:[110,-560] beide greep, brief op x -75
- D gestoelte: chasles `{l:[-110,-445],r:[110,-445]}`, `{x:960,y:1040,s:0.75}`, tafelY 690
- F: vrain `{oud:true,l:[-90,-510],...}`, `{x:1000,y:1330,s:1.02}`

Eigen vorm: `galileo({kop, vingers 0..1, handVoor 0|1, l, kr, adem})` buste, oorsprong midden onder, 590 hoog; vingers:1 opent de hand en één oog kijkt (kop.look/blink); op doek `g(P.galileo(..),{y:240,s:0.8})`. `lazarusArm({h,dx,hand,vast,hr})` arm uit de grond (basis achter een rand). `rechter({hamer 0..1, kantel, kleur, rand, ogen})` oorsprong balierand, `{x:1610,y:474,s:0.8}`. `academielid(i,{buig,kantel,ogen,look,blink,kleur,rand})` oorsprong bankrand, 330 hoog. `academierij({n,stap,x0,y,s,buig,zaad})` voorgrondrij y 1040 s .95. Losse hoofden (oorsprong kin): vrainHoofd, chaslesHoofd, faugereHoofd, cleopatraHoofd, caesarionHoofd, newtonHoofd, alexanderHoofd, lazarusHoofd, galileoHoofd.

### vrain-decors.mjs (x -200..2120, y -120..1200)
- `decorA({t})` achter, meubel, voor; tafel x 420-1500, blad y 790; zon (1330,560); los `tafelA(x,b)`. `graf(steen 0..1)` midden onder, 460x350.
- `decorB({t,kaarsAan,deurlicht 0..1,klachten})` achter, meubel; tafel x 260-1220, blad 800; deur x 1526-1784; raam (1010,330); kaars op (1100,806); `tafelB`.
- `waslijn({x0,y0,x1,y1,zak,t,s,brieven:[{naam,kaartje:true|schaal,tekst,op,vol,k 0..1,zwaai}]})`
- `decorC({hoogte 0..1,leeg,donker 0..1,buiten:'nacht'|'dag'|'avond',portret,raam})` achter, meubel, voor; bureau x 470-1450, blad 800; raam (1290,340); voor = insluitende stapels vanaf hoogte .35; `tafelC`, `stapelsVoor(h)`, `boograam`.
- `decorD({avond,doek,licht,papier 0..1,toonDoek})` achter, banken, vloer, lampen, meubel, voor; `doek` = svg, oorsprong midden doek (beeld 960,300; 640x440); gestoelte x 960 blad 690; voor = bankrand y 1010. Gebruik altijd `D.zaalD(d, i => P.academielid(i,{ogen:true,buig}), {perRij:2})` in plaats van d.achter. `lessenaar(avond)` midden onder, blad y -330; tennis op x 560 en 1360, y 1050.
- `decorE({deur,licht})` achter, balie, meubel, voor; volgorde achter, rechter, balie, meubel (bank), daarna personages; bank x 330-1270; zittend `{houding:'zit',zitH:300}` s .72 y 1020; voor = hek y 930 (optioneel). `getuigenhok()` midden onder, rand y -400.
- `decorF({t,bel 0..1,stof})` achter, meubel; toonbank x 640-1600 blad 800; deur x 1400-1690; bel (1450,128); `toonbank(x,b)`.
- `eiffel({naam,zoom 0..1,t})` heel beeld; 1 = naam groot op (960,480).
- `bibliotheek({weg,n:7,boek0:260,stap:220})` boek i op x 260+i*220, y 630. `celdeur({open})` achter, deur; figuur ertussen `{x:960,y:900,s:0.6}`, opening x 790-1130.
- `gloed(x,y,straal,koud,op)` (houd op .3-.5 of achter het figuur), `VIGNET`, `boekenrij, kast, gestoelte, balieE, getuigenbank, hekE, kachel`.

### vrain-voorwerpen.mjs
`brief({naam,zaad,vol,zegel,gloed})` 170x220 midden (plat: sy .2); `briefDicht()`; `prijskaartje({tekst,zwaai,touw})` oorsprong ophangpunt, regels met \n; `woordenboek({open,titel,kaft,kaftS,plaat})` 200x260 midden onder, open x -300..100 met lege bladzijden (Cleopatra-kaft: zie blad 28 in ontwerp.mjs); `boekrug(i,b,h)`; `appel({lint,hap})` straal 44 (hap niet samen met lint getest); `lint(golf)`; `stempel({tekst})` oorsprong knop, zool y 112; `afdruk({tekst,r,kleur})` 500x112; `ganzenveer({inkt})` greep, punt y 52; `inktpot()`, `kaars(t,{h,aan})`; `vergrootglas({achterlens})` lens (0,-140) r 66; `medaille({los,schijf})`; `hamer()`; `koffer({label})`; `bordje({regels,b})`; `stapel(h,{b,zaad,labels})`; `krabbel`; `krijtbord({regels,k,b,h,poten,maat})`, `grafiek({titel,punten,k,kleur,b,h})`, `pamflet()` (midden). Kleuren: PAPIER, PAPIER_S, KRAS, GOUD, GOUD_S, ROOD, ROOD_S, BLAUW, WIT.

### vrain-titels.mjs
`ondertitel(t,regels,{x:960,y:992,maat:64,max:36})`, `stukken(regels)`; `hoofdstuktitel(t,nr,titel,{t0:0,duur:2.4,y:470,kleur,kleurS})`; `plaats(t,tekst,t0,t1)` (y 170); `stoot(t,tekst,t0,t1,{x,y,maat,r})` grote gele klap; `vraag(t,t0,t1)` de kleine vraag (hoofdstuk 5 en 7 met dezelfde waarden); `teller(n)`; `veeg(t,t0)` overgang .4 s; `knipper(t,...momenten)`, `knippert(t,zaad)`; `camera(svg,{z,cx,cy,naarX,naarY,dx,dy,r})`; `schok(t,t0,a)`; `sleutels(t,[[tijd,waarde|lijst,'zacht'|'snel'|'veer'|'vast'],...])`; `schrijfhand(t,aan)` optellen bij handpositie.

### vrain-muziek.mjs
`class VrainMix extends Mix` (oude effecten en `stem()` werken). `m.muziek(hfd,0,DUUR,{stiltes:[[a,b]],gain,versnel,melodie})` (5: versnel 1.6-2); stemmingen 1 harp, 2 pizzicato, 3 wals, 4 mars, 5 klarinet, 6 klok bijna leeg, 7 speeldoos. `thema`, `slot(t)`, `zwel(t,d)`, `fanfare(t,gain,zak)`.
Effecten (t,sterkte): winkelbel, stempelslag, druppel, hap, tennis(+hoog), piepje, glas, boekplof, boekdicht, greep, hout, trom, roffeltje, celdeur (dreun op +1,3 s), voetstap(t,v,klein). Met duur (t,d,v): veer, krijt, potlood, geritsel(+zwel), lawine, steen, applaus, blaas, kaarsvuur; papier(t,v,d), bank(t,v,d), valtoon(t,d,v,van,naar), uurwerk(t0,t1,v). Met aantal: klop(t,n,v,stap), hamer(t,v,n), munten(t,n,v), kerstbel(t,n,v), telraam(t,n,v,stap). Uit Mix: kuch, menigte, wind, knetter, tik, klap, demp, stilte (wist alles; `stiltes` bij muziek alleen de muziek).

## Let op
- In D staat Chasles aan het gestoelte vóór het doek: zet camera of spreker opzij als het doek leesbaar moet zijn.
- `sx:-1` spiegelt ook licht en tekst; gebruik `draai:-0.8`.
- galileo `handVoor` alleen 0 of 1.
