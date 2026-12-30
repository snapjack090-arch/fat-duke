# Verslag proefrun 2: lange video (30 december 2026)

**Er is geen video gemaakt.** Het netwerkbeleid van de cloudomgeving weigert huggingface.co, waar het stemmodel vandaan komt. Zoals de opdracht voorschrijft zijn alleen onderzoek en script gedaan. De blokkade is niet omzeild.

## Foutmeldingen
- Node zonder proxy: `Error: getaddrinfo ENOTFOUND huggingface.co`
- Node met `NODE_USE_ENV_PROXY=1`: `RequestAbortedError [AbortError]: Proxy response (403) !== 200 when HTTP Tunneling`
- curl: `curl: (56) CONNECT tunnel failed, response 403`
- Proxy: `huggingface.co:443 — connect_rejected, HTTP 403 (this session's network settings don't allow this host)`
- Webpagina's: en.wikipedia.org (`connect_rejected, HTTP 403`; WebFetch: `getaddrinfo ENOTFOUND`) en publicdomainreview.org (`getaddrinfo ENOTFOUND`).

## Wat je moet doen
Sta in de netwerkinstellingen van de omgeving van deze routine toe: `huggingface.co`, `*.hf.co`, en voor de bronnen minstens `mathshistory.st-andrews.ac.uk`, `en.wikipedia.org`, `www.gutenberg.org` (of ruimere webtoegang). Uitleg: https://code.claude.com/docs/en/claude-code-on-the-web. Dit was in proefrun 1 ook al het probleem. Start daarna de routine opnieuw.

## Onderwerp
Denis Vrain-Lucas verkocht tussen 1861 en 1869 ongeveer 27.000 vervalste brieven aan de wiskundige Michel Chasles, ook van Cleopatra, in het Frans. Chasles wilde er onder meer mee bewijzen dat Pascal eerder dan Newton op de zwaartekracht kwam.

**Niche:** in zoekresultaten stonden een podcastaflevering en een short met een verwante titel, verder Franstalige video's. Geen grote Engelstalige video gevonden. Geen video bekeken en geen kijkcijfers gezien, dus dit is een inschatting. Er zijn wel geschreven stukken (onder meer Wikipedia en MacTutor).

## Af
- `onderzoek.md`: 31 feiten met bronlinks, met markering "niet bevestigd".
- `script-video.md` en `bron/regels.json`: 84 regels, ruim 700 woorden, 7 hoofdstukken, 26 scènes. Geschatte duur ongeveer 5:08 (niet gemeten).
- `producties/onderwerpen.md` bijgewerkt.

## Niet af
- Geen stem, personages, decors, muziek, animatie of `video.mp4`. Daarom ook geen beeld- en geluidscontrole.
- Geen shorts (zo was de opdracht).

## Keuzes en controle
- Ik heb de beweringen in het script naast `onderzoek.md` gelegd. Eén aanpassing: het levenseinde van Vrain-Lucas (regels 81-83) wordt nu als verhaal gebracht.
- De blinde Galileo (regels 53-56) heeft maar één bron; stem en tekst in beeld zeggen dat. Schrappen kan.
- Het script is niet verder aangescherpt. Na de stemopname moet de duur opnieuw worden bekeken.

## Zelf nakijken
- **Alle feiten.** Geen enkele bronpagina is geopend; alles komt uit samenvattingen van zoekresultaten. De eis van twee geopende, onafhankelijke bronnen is niet gehaald.
- "Nine a day", "five francs a letter", "a hundred letters" en "eleven days" zijn eigen rekensommen.
- "French hadn't been invented yet", Newtons appel en de omschrijving van Boyle en Pascal zijn algemene kennis, niet uit het onderzoek.
- De klankspelling van de Franse namen in `regels.json` is niet getest.

## Titelideeën, beschrijving en hoofdstuktijden
1. He Bought a Letter From Cleopatra. It Was in French.
2. The Mathematician Who Bought 27,000 Fake Letters
3. The Forger Who Tried to Take Gravity From Newton

Beschrijving:
> In the 1860s, one of France's leading mathematicians bought around 27,000 historical documents from a single clerk. The authors included Galileo, Cleopatra and Lazarus. The ancient ones were in French. Then he used some of them to argue that a Frenchman beat Newton to gravity.

Hoofdstuktijden (**schatting**, vervang na het monteren door `video.hoofdstukken.txt`):

    0:00 Cleopatra's French
    0:40 Nine a Day
    1:23 The Man With the Medal
    2:07 France vs. Newton
    2:54 Objection!
    3:46 The Witness
    4:32 Old Books

## Duur en tokens
Start 22:40 UTC.

| Stap | Minuten | Tokens subagent |
|---|---|---|
| Voorbereiding en stemtest | ongeveer 1,5 | - |
| Onderzoek | 2,4 | 66.794 |
| Script | 3,0 | 50.026 |
| Stem, animatie, controle van de video | niet gedaan | - |
| Verslag en opslaan | ongeveer 2 | - |

Het tokengebruik van de hoofdsessie is niet zichtbaar.

## Problemen met de cloudomgeving
Alleen de netwerkblokkade hierboven. ffmpeg en de Node-pakketten installeerden (npm meldt 4 kwetsbaarheden met ernst "high" in de afhankelijkheden; niet onderzocht).

## Bronnen en licenties
- Feiten: links per feit in `onderzoek.md` (niet geopend).
- Beeld, muziek en stem: niets gemaakt of gebruikt.

## Is 1 lange video plus 3 shorts per dag haalbaar?
**Nog niet te zeggen: deze proefrun heeft het dure deel niet getest.** Onderzoek en script zijn goedkoop (samen ongeveer 6 minuten en 117.000 tokens aan subagenten). Animatie is het zware werk: proefrun 1 kostte ongeveer 158.000 tokens voor de animator voor 28 seconden. Voor 5 minuten plus 3 shorts verwacht ik een veelvoud daarvan, en of dat binnen je gebruikslimiet past is onbekend. Met de huidige netwerkinstellingen is het dagdoel niet publicatieklaar te halen.
