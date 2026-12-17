# Ontwerpverslag - Maarten Ceulemans

Portfolio voor portfolio.mcvisuals.be. Brief: `brief.txt`. Inhoudsplan: `content.md`. Werkafspraken: `AGENTS.md`.

## 1. Voor wie is de site, en wat moet die bezoeker kunnen doen?
Twee soorten bezoekers met een andere vraag:
- **Bedrijven en verenigingen die een website zoeken**, zoals een traiteur. Ze willen een echt project zien, mijn rol en de technologie.
- **Artiesten, agencies, organisatoren en koppels die een fotograaf zoeken.** Ze willen foto's van echte events zien.

Beiden moeten op basis van eerder werk beslissen of ze contact opnemen. De belangrijkste taak: een project vinden dat bij hun vraag past, en daarna een aanvraag starten met de juiste reden (website of fotografie).

## 2. Welke richtingen verkende ik, en waarom koos ik deze?
Drie richtingen, met AI verkend in Figma Make, elk vanuit een ander idee. Het zijn conceptstudies met eigen beelden, geen werkende pagina's.

| A · Projectindex | B · Twee ingangen | C · Podium |
|---|---|---|
| ![Lichte typografische index](docs/index.jpg) | ![Twee gelijkwaardige diensten](docs/split.jpg) | ![Donkere introductie met concertbeeld](docs/podium.jpg) |
| Idee: werk als lijst. Snel te scannen voor wie de categorie al kent, maar er is weinig ruimte voor de fotografie. | Idee: meteen kiezen. De bezoeker kiest bovenaan tussen een website en een fotograaf. Wie beide wil zien, moet terug. | Idee: eerst tonen. Een gezamenlijke introductie met een eigen concertfoto, daarna voorbeelden uit beide disciplines. |

**Keuze: C.** De brief zegt dat bezoekers "snel echte projecten" willen zien. C toont meteen eigen werk, en dat werk is mijn sterkste argument. Het risico van C is dat fotografie webdesign overschaduwt. Daarom:
- staat klantwerk (De Bourgondiër) als eerste bij Uitgelicht werk;
- neemt het blok "Waarvoor contacteer je mij?" de keuze uit B over, maar pas nadat de bezoeker voorbeelden van beide heeft gezien;
- blijft de lijst uit A bestaan als filterbare projectenpagina.

Daarvoor bestonden al twee eerdere versies. Hieronder staan ze naast elkaar.

![Home: voor, tussen en na](docs/verslag/home-voor-tussen-na.jpg)
![Home op gsm: voor, tussen en na](docs/verslag/gsm-voor-tussen-na.jpg)

## 3. Welke keuzes maakte ik zelf?

**Waarom deze typografie, kleur en spacing.** Alles staat als token in `css/tokens.css`.
- **Anton in hoofdletters voor koppen.** Smal, zwaar en luid, zoals een affiche of line-up van een festival. Dat past bij de events die ik fotografeer en bij de artiesten en organisatoren die ik wil bereiken. Voor lopende tekst, labels en knoppen gebruik ik Inter, omdat die klein goed leesbaar blijft. Er is geen derde lettertype.
- **Donker met koraal.** De donkere kop en voet komen van mcvisuals.be. Donker voelt als een zaal waar het licht uit is, en concertfoto's springen er meer uit. Koraal is de kleur van mijn merk. Het staat enkel op wat je moet zien: de knop, de stip voor elk label en de focusring. Als tekst op een lichte achtergrond haalde koraal geen 4,5 : 1. Daar gebruik ik een donkerdere versie (`--color-accent-text`).
- **Lichte secties tussen de donkere.** Projecten, uitleg en het formulier staan op licht. Een bedrijf dat een website zoekt, moet die rustig kunnen lezen. Nooit twee donkere secties na elkaar, zodat het ritme duidelijk blijft.
- **Vaste schalen.** Tekst loopt van `--font-size-xs` tot `--font-size-2xl`, en afstanden van `--space-3xs` (4 px) tot `--space-2xl`. De grote koppen schalen mee met de breedte (`clamp`), zodat gsm en desktop dezelfde verhoudingen houden.
- **Eén knop per scherm.** Al de rest is een tekstlink met pijl. Zo zie je meteen wat de volgende stap is.

**Mijn regels zie je terug in het resultaat:**

| Regel in AGENTS.md | Waar je die ziet |
|---|---|
| Eén `.btn` per scherm | Home: enkel "Bekijk mijn projecten" is koraal, "Neem contact op" is een tekstlink |
| Fotoreeks nooit automatisch | De fotoreeks op home wisselt enkel met de knoppen ← → of de pijltjestoetsen |
| Geen hamburgermenu | Op gsm loopt de navigatie door op een tweede regel |
| Enkel cijfers die kloppen | "8 projecten", "3 in development, 5 in fotografie", "12 events" uit mijn cv |
| Foutmeldingen zeggen wat en hoe | "Vul je e-mailadres in, bv. naam@voorbeeld.be" |
| Ontbrekende info weglaten | Geen jaartal bij de eventfoto's en het huwelijk, geen sportproject |
| Alles werkt met het toetsenbord | Een koraal focusring op elke link, knop, filter en projectkaart |

**Stijl: mijn eigen merk in plaats van mijn cv.** AI volgde eerst de stijl van mijn cv-pdf. Dat voelde als een document, niet als een website. Ik vroeg om de donkere basis en het koraal van mcvisuals.be te combineren met de lichte secties en Anton-koppen van portfolio.mcvisuals.be, met mijn MC-Visuals-logo. Zo herken je de site als de mijne.

**Alles kleiner, rustiger op desktop.** De eerste uitwerking was te groot: enorme koppen en veel lege ruimte. Ik liet de schaal van de koppen en de contentbreedte duidelijk kleiner maken, met meer naast elkaar op desktop.

**Projectkaarten: eerst zonder beeld, daarna met het juiste beeld.** Grote screenshots in de kaarten maakten de projectenpagina druk. Eerst liet ik ze weghalen (enkel tekst). Daarna bleek dat je zonder beeld niet ziet waarover een project gaat. Mijn compromis: fotografie toont één foto uit het project, websites tonen een desktop- en gsm-weergave op een effen vlak. De grote screenshots staan op de projectpagina, in een galerij met lightbox.

![Projectenpagina: voor, tussen en na](docs/verslag/projecten-voor-tussen-na.jpg)

**Geen stage meer.** Ik zoek geen stageplaats meer, maar opdrachten. Alles over stage verdween, ook in het formulier. De twee keuzes zijn nu Website en Fotografie, met een eigen hint en eigen velden per keuze.

**Formuliervelden met meer houvast.** De velden zagen er "kaal" uit (enkel een lijn). Ik koos grijze vlakken met afgeronde hoeken en een koraal rand bij focus. Het formulier staat in twee stappen, zodat een fotograafaanvraag de juiste vragen krijgt (soort event, datum, locatie).

![Contact: tussen en na](docs/verslag/contact-tussen-na.jpg)

**Projectpagina's met meer uitleg.** De eerste projectpagina's waren te beknopt. Ik vroeg om jaar en duur, "de vraag" en "mijn aanpak", een link naar de live site en meer beelden.

![Projectpagina: tussen en na](docs/verslag/projectpagina-tussen-na.jpg)

**Teksten die ik weigerde.** AI stelde zinnen voor die niet klopten of niet als mij klonken, zoals "5 projecten, allemaal af", "ik ken de zaak van binnenuit" en "ik was meteen mijn eigen klant". Die heb ik geschrapt. De teksten op Over mij komen uit mijn eigen site mcvisuals.be.

**Waar AI tekortschoot in de Figma-versie** (opgelost bij het terugzetten naar statische HTML):
- **Breekpunten in px:** in strijd met "geen losse waarden". Ze zijn omgezet naar `em` en gedocumenteerd in AGENTS.md. De overige losse waarden werden tokens met een semantische naam.
- **Koraal als tekst op licht:** het punt achter koppen haalde maar 2,8 : 1. Op licht gebruikt het nu `--color-accent-text`.
- **Formulierveld zonder naam:** "Wat heb je nodig?" werd nooit verstuurd. Het heet nu `opdracht` en komt mee in de mail.
- **React, Vite en Tailwind:** die waren meegeleverd maar niet nodig voor een statische site. Ik verwijderde ze; de inhoud staat in de HTML.
- **AGENTS.md:** Figma Make had mijn eigen werkafspraken vervangen door de standaardtekst van de tool. Ik zette mijn eigen regels terug.

## 4. Wat liep er mis, en hoe loste ik het op?
- **Te weinig contrast bij uitgeschakelde knoppen.** Witte tekst op de grijze knop haalde geen 4,5 : 1. Ik gebruik nu een donkerder grijs (`--color-disabled`).
- **Horizontaal scrollen op 320 px.** Lange titels en de zijkolom liepen uit beeld. Opgelost met `min(100%, …)`, `min-width: 0` en woordafbreking. Alle 28 pagina's zijn getest op 320, 640 en 1280 px.
- **Verborgen velden toch zichtbaar.** Bij "Website" verschenen de velden voor datum en locatie, omdat `display: flex` het `hidden`-attribuut overschreef. De regel `[hidden] { display: none !important; }` lost dat voor de hele site op.
- **Foutpagina's waren een doodlopende weg.** De 404 had twee links en er was niets voor andere fouten. Nu zijn er foutpagina's voor 404 (niet gevonden), 403 (geen toegang) en 500 (serverfout), in het Nederlands en het Engels. Elke pagina zegt wat er misging en wat je kunt doen, met de gewone navigatie, drie ingangen (projecten, contact, over mij) en een e-mailadres om een kapotte link te melden. `.htaccess` en `en/.htaccess` koppelen ze aan de server.
- **Randgevallen.** Ik testte elke pagina op 320, 640 (zoals 200 % zoom) en 1280 px, met kapotte beelden, extreem lange titels en vier keer zo lange tekst. Twee problemen:
  - Een lang woord in een kop of label duwde de pagina breder dan het scherm. Opgelost met `overflow-wrap: anywhere`.
  - Een ontbrekende foto in de galerij op gsm viel weg tot 0 px hoog. Die krijgt nu een vaste verhouding als reserve (`aspect-ratio: auto 4 / 3`), zodat het grijze vlak en de alt-tekst zichtbaar blijven.
- **Mailen werkt niet zonder PHP.** Lokaal en op een statische host kan het formulier niet versturen. Buiten portfolio.mcvisuals.be opent het daarom een e-mailconcept, en de foutmelding geeft altijd het rechtstreekse e-mailadres.

**Gebruikerstest - nog uit te voeren (zelf invullen voor indiening).**
- Taak 1: "Je organiseert een fuif. Zoek een fotograaf en bereid een aanvraag voor."
- Taak 2: "Je hebt een zaak. Zoek een voorbeeld van een website die ik maakte."
- Kijk toe zonder te helpen. Noteer per persoon waar die aarzelt en wat je daarna aanpaste.

| Testpersoon (geen naam) | Taak | Waar aarzelde die? | Wat paste ik aan? |
|---|---|---|---|
| | | | |

## Tools en modellen
- **Claude Code (Claude Opus 5.5):** vragen over inhoud en stijl, de eerdere versies van de site (lay-out, kaarten, galerij met lightbox, tweestappenformulier), het omzetten van de Figma-versie naar statische HTML, en controles op 320 px, contrast, klikzones, toetsenbord en links. Ook de schermafbeeldingen en het ordenen van deze tekst.
- **Figma Make (OpenAI-assistent, exacte modelversie niet zichtbaar):** de drie richtingen A, B en C, het ontwerpvoorstel voor C en een eerste versie van de code.
- **Python (Pillow) en ImageMagick:** uitsneden van foto's, kaartbeelden en de vergelijkingen in dit verslag.
- **Python (`build.py`):** genereert de statische HTML uit `src/`.
- Geen persoonsgegevens van klanten of testpersonen in AI-tools. De foto's van het huwelijk staan online met toestemming van het koppel. Bronnen staan in `content.md`.
