# Verslag proefrun 1 (30 december 2026)

## Aanvulling 31 december 2026: nu met stem
- `short-1.mp4` heeft nu een stem (Kokoro-82M, `am_fenrir`, Apache 2.0, op de pc van de eigenaar opgenomen). De ondertiteling loopt mee met de stem. Elke zin ligt minstens 12,5 dB boven de rest; volume -15,2 LUFS.
- Feiten nagekeken op Wikipedia, Amusing Planet, Story of Leicester en Mental Floss: ongeveer 50.000 bezoekers, het gerucht over de ballon, Coxwell die eerst zelf het gas liet ontsnappen, de verscheurde ballon en de verbrande mand kloppen. De bijnaam "Balloonatics" staat in drie van de vier bronnen; wie hem bedacht verschilt, dus de video noemt niemand.
- Hieronder staat het oorspronkelijke verslag, van voor de stem.

**De short is af, maar zonder stem.** Het netwerkbeleid van de cloudomgeving weigert huggingface.co, waar het stemmodel vandaan komt.

## Onderwerp
De ballonrel van Leicester, 11 juli 1864: een menigte van ongeveer 50.000 mensen sloopt een luchtballon na een gerucht dat het niet de grootste van de ballonvaarder was.

**Waarom niche:** twee zoekopdrachten op youtube.com vonden geen video over deze rel. Dat bewijst niet dat er geen is. Er zijn wel geschreven stukken (Wikipedia, Mental Floss, Amusing Planet). Duidelijk onbekender dan de meat shower, is de inschatting; gemeten is dat niet.

## Af
- `short-1.mp4`: 28,0 seconden, 1080x1920, 24 beelden per seconde, H.264 met stereo AAC, met grote Engelse ondertiteling, eigen muziek en effecten.
- Broncode in `bron/`, nieuwe personages en decors in `assets/`.
- Script met drie titelideeën, beschrijving, thumbnailidee en voice-overtekst in `script-short-1.md`.

## Niet gedaan
- Geen stem.
- Geen hoofdvideo en geen andere shorts (zo was de opdracht).
- Geen thumbnail, alleen een idee.

## Controle
- Van elke scène beelden uit begin, midden en einde van de mp4 bekeken: geen losse ledematen, afgesneden tekst, bedekte gezichten of onbedoeld lege beelden. Het slot (27,7 tot 28,0 s) is bewust zwart met alleen "BALLOONATICS."
- Eén herstelronde: een vestknoop piepte tussen twee woorden door en las als "A' RUMOUR".
- Geluid: -14,7 LUFS, true peak -3,7 dBFS. De stilte voor de grap (17,2 tot 18,0 s) is echt stil (-91 dB).
- De eis "stem 10 dB boven effecten en muziek" is niet van toepassing: er is geen stem.
- Niet gedaan: het geluid beluisteren. Het is alleen gemeten.

## Keuzes
- De ondertiteling volgt de tijdtabel in het script. Het opnemen van de stem vóór de animatie kon niet.
- De short duurt 28 seconden, omdat de kijker alles moet kunnen lezen.
- De animator maakte lange ondertitels twee regels hoog en voegde een teller tot 50.000 toe.

## Duur per stap (minuten, afgerond)
| Stap | Minuten |
|---|---|
| Voorbereiding en stemtest | 1,5 |
| Onderzoek | 2,5 |
| Script | 1 |
| Animatie (inclusief renderen) | 11,5 |
| Controle en herstel | 2,5 |
| Verslag en opslaan | 1 |
| **Totaal** | **ongeveer 20** |

## Problemen met de cloudomgeving
1. **Stemmodel geblokkeerd.** Zonder proxy: `getaddrinfo ENOTFOUND huggingface.co`. Met `NODE_USE_ENV_PROXY=1`: `Proxy response (403) !== 200 when HTTP Tunneling`, en de proxy meldde `huggingface.co:443 — connect_rejected, HTTP 403 (this session's network settings don't allow this host)`. Niet omzeild.
2. **Bronpagina's niet te openen** voor de onderzoeker (Wikipedia, Mental Floss, Story of Leicester, Amusing Planet). Alleen zoekresultaten waren zichtbaar.

**Oplossing door de eigenaar:** sta in de netwerkinstellingen van de omgeving `huggingface.co` en `*.hf.co` (downloadservers) toe, plus de brondomeinen of ruimere webtoegang. Uitleg: https://code.claude.com/docs/en/claude-code-on-the-web

ffmpeg en de Node-pakketten installeerden zonder problemen.

## Zelf nakijken
- **Feiten controleren op de bronpagina's vóór publicatie.** Ze komen uit samenvattingen van zoekresultaten. De bronnen zijn moderne navertellingen die waarschijnlijk op dezelfde kranten uit 1864 teruggaan.
- Of het gerucht klopte is niet bevestigd; de video noemt het alleen een gerucht.
- Verzonnen voor het beeld: de man met het gerucht, het vergrootglas, de agent die de wolk in wordt getrokken, het sjaaltje en het ballonnetje.
- Kijk en luister de video helemaal, vooral de fanfare, het geroezemoes en het leeglopen. Het inzakken van de ballon (rond 16 tot 17 s) oogt wat rommelig.
- Beoordeel of een short zonder stem goed genoeg is. Komt de stem erbij, dan moeten de timing en de muziek worden aangepast.

## Bronnen en licenties
- Beeld, muziek en effecten: zelf gemaakt met code in `assets/` en `bron/`. Geen extern materiaal.
- Lettertype: Anton (SIL Open Font License, `assets/lettertype/OFL.txt`).
- Stem: niet gebruikt.
- Feiten: links in `onderzoek.md`.

## Is 1 hoofdvideo plus 3 shorts per dag haalbaar?
**Waarschijnlijk wel qua tijd, maar dat is nog niet bewezen.**
- Mijn schatting: 3 shorts in ongeveer 1 uur na elkaar, en de hoofdvideo in 1,5 tot 3 uur. Die bevat grofweg tien keer zoveel beeld als deze short.
- Renderen is niet de bottleneck: 28 seconden kostte ongeveer 1 minuut met 4 processen. Het tekenen en controleren wel.
- Het grootste risico is de gebruikslimiet van je abonnement: alleen de animator verbruikte al ongeveer 158.000 tokens voor deze ene short. Hoeveel ruimte er per dag is, heb ik niet kunnen meten.
- De kwaliteit van een video van 3 tot 5 minuten is nog niet getest. Doe eerst een proefrun met alleen een hoofdvideo.
- Zonder toegang tot het stemmodel en de bronpagina's is het dagdoel niet publicatieklaar te halen.

## Opnieuw maken
`node studio/maak.mjs producties/proefrun-1/bron/short-1.mjs producties/proefrun-1/bron/geluid-1.mjs producties/proefrun-1/short-1.mp4 4`
