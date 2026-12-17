# content.md - Portfolio Maarten Ceulemans

Inhoudsplan: wat er op de site komt, voor wie en in welke volgorde.
De teksten zelf staan in `src/pages/`. Pas dit bestand aan als de structuur verandert, niet bij elke tekstwijziging.

## Bezoekers
- **Bedrijven, verenigingen en zelfstandigen** die een website zoeken. Willen: echte projecten, gebruikte technologie, contact.
- **Artiesten, agencies, organisatoren en koppels** die een fotograaf zoeken (events, huwelijk, bedrijfsevent). Willen: foto's van echt werk, voor wie ik al werkte, contact.

Beide willen snel zien wat ik al gemaakt heb en hoe ze me bereiken. Daarom staan projecten bovenaan en is contact altijd één klik ver.

## Sitemap
Volgorde = belangrijkheid voor de bezoeker. Elke pagina bestaat in het Nederlands (root) en Engels (`/en/`).

| Pagina | NL | EN | Waarom op deze plek |
|---|---|---|---|
| Home | `/` | `/en/` | Wie ik ben en wat ik doe, in één scherm. Leidt naar projecten. |
| Projecten | `/projecten.html` | `/en/projects.html` | Hoofdtaak van beide bezoekers: werk bekijken. Met filter development / fotografie. |
| Projectpagina (8) | `/projecten/<slug>.html` | `/en/projects/<slug>.html` | Per project: wat, voor wie, mijn rol, technologie of camera, beelden. |
| Over mij | `/over-mij.html` | `/en/about.html` | Wie ik ben als persoon: mijn verhaal, welke opdrachten ik doe, wat ik buiten werk doe en mijn gear. Na de projecten, want eerst werk, dan de persoon. |
| Contact | `/contact.html` | `/en/contact.html` | Eindpunt van elke pagina, en altijd bereikbaar via de knop in de kop. Formulier in 2 stappen. |
| cv | `/cv.html` | `/en/cv.html` | Voor wie mijn achtergrond wil zien: werk en opleiding als tijdlijn, plus de pdf. |
| Foutpagina's | `/404.html`, `/403.html`, `/500.html` (EN onder `/en/`) | - | Zeggen wat er misging en wat je kunt doen: knop naar de projecten, link naar home, drie ingangen (projecten, contact, over mij) en een e-mailadres om een kapotte link te melden. `.htaccess` koppelt ze aan de server. |

Waarom meerdere pagina's en geen one-pager: 8 projecten met elk eigen beelden, plus cv en ervaring. Op één pagina wordt dat een lange scroll waar een artiest door development moet en een bedrijf dat een website zoekt door fotografie. Met een projectpagina per project kan ik een link naar precies dat project doorsturen.

Oude adressen (`portfolio.html`, `about.html`, `project-detail.html`) sturen door naar de nieuwe pagina's.

## Home
- **Doel:** in één oogopslag weten wie ik ben, wat ik doe en waarom.
- **Voor wie:** iedereen, eerste indruk.
- **Kernboodschap:** developer en fotograaf uit Wechelderzande (Lille). Ik maak websites en fotografeer events, huwelijken en bedrijven.
- **Secties, in deze volgorde:**
  - **Intro (donker):** links de locatie, titel en acties; rechts een handmatige reeks met vier eventfoto’s, te beginnen met Bier & Tette TD. Werk eerst, want dat is wat beide bezoekers komen zoeken.
  - **Uitgelicht werk (licht):** 3 projecten als beeldkaarten: De Bourgondiër (klantwerk), eventfotografie en mcvisuals.be. Voor wie snel scant. Link naar alle 8.
  - **Vers van de dansvloer (donker):** foto-mozaïek met 5 eventfoto's die je op volledig scherm kunt openen. Voor artiesten en agencies: tonen in plaats van vertellen.
  - **Waarvoor contacteer je mij? (licht):** twee blokken, "Een website" en "Een fotograaf", elk naar het formulier met de juiste reden al aangeduid. Zo komt elke bezoeker op de juiste plek.
  - **Voet:** uitnodiging om samen iets te maken, e-maillink, contact en pagina's. Op elke pagina.
- **Primaire actie:** Bekijk mijn projecten.

## Projecten
- **Doel:** tonen wat ik al heb afgewerkt en voor wie.
- **Voor wie:** beide bezoekers. Wie een website zoekt, filtert op Development; wie een fotograaf zoekt, op Fotografie.
- **Kernboodschap:** 8 echte projecten, 3 in development, 5 in fotografie.
- **Weergave:** beeldkaarten met soort en titel. Zo zie je meteen waarover het gaat. Fotografie toont een foto uit het project, websites een combinatie van desktop en gsm met de gebruikte technologie. Alle andere beelden staan op de projectpagina.
- **Interactie:** filter Alles / Development / Fotografie. De URL bewaart de keuze bij terugkeer vanuit een project en bij het wisselen van taal. Zonder JavaScript zie je gewoon alles.
- **Volgorde:** klantwerk eerst, daarna eigen werk en school.
- **Primaire actie:** project openen.

### Opbouw van een projectpagina
1. **Kop (donker):** openingsfoto of desktop- en gsm-voorbeeld, soort, titel, één zin, feiten op één rij (jaar, duur, klant, rol, technologie of camera), knop naar het formulier en link naar de live site.
2. **Verhaal (licht):** blokken naast elkaar, zoals "De vraag", "Mijn aanpak", "Resultaat".
3. **Beelden (grijs):** galerij. Klik opent een lightbox met vorige/volgende, sluiten met Esc. Zonder JavaScript opent de foto gewoon.
4. **Vorig / volgend project** met een kleine voorbeeldfoto.

### 1. De Bourgondiër
- Soort: Webdesign - klantproject
- Wat: Een volledig nieuwe website voor traiteur De Bourgondiër, van ontwerp tot online.
- Jaar: 2025
- Duur: Enkele weken
- Klant: Traiteur De Bourgondiër, Herentals
- Mijn rol: Ontwerp en bouw
- Technologie: WordPress, HTML & CSS, JavaScript
- Link: https://debourgondier.be/
- Beelden: 7 (`/images/projecten/`)

### 2. Eventfotografie
- Soort: Fotografie - MC Visuals
- Wat: Festivals, fuiven en artiesten, onder mijn eigen merk MC Visuals.
- Aantal: 12 events
- Voor wie: Hellow Yellow, Flo Ryan, SNDR, KDG TD, Bier & Tette TD, HSC Brabo
- Mijn rol: Fotograaf en bewerking
- Camera: Sony A7 III
- Bewerking: Lightroom
- Link: https://mcvisuals.be/portfolio.html
- Beelden: 13 (`/images/events/`)

### 3. Huwelijk Jolien & Philip
- Soort: Fotografie - huwelijk
- Wat: Ik fotografeerde het huwelijk van Jolien en Philip.
- Voor wie: Jolien en Philip
- Mijn rol: Fotograaf en bewerking
- Camera: Sony A7 III
- Bewerking: Lightroom
- Beelden: 6 (`/images/huwelijk/`)

### 4. Bedrijfsevents
- Soort: Fotografie - bedrijven
- Wat: Sprekers, panels en publiek op The Digital Startup en de opendeurdag van Thomas More.
- Events: The Digital Startup (september 2026), opendeurdag Thomas More
- Mijn rol: Fotograaf en bewerking
- Camera: Sony A7 III
- Bewerking: Lightroom
- Beelden: 6 (`/images/bedrijf/`)

### 5. mcvisuals.be
- Soort: Webdesign - eigen project
- Wat: De website van mijn fotografie. Hier nemen klanten contact op voor fotografieopdrachten.
- Status: Loopt nog, ik werk er nog aan
- Voor wie: Mezelf: MC Visuals
- Mijn rol: Alles: ontwerp, development en foto's
- Technologie: HTML & CSS, JavaScript, PHP
- Link: https://mcvisuals.be/
- Beelden: 7 (`/images/projecten/`)

### 6. Grafiekje
- Soort: Development - schoolproject
- Wat: Een webapplicatie voor basisschool t'Grafiekje in Tongerlo, om alles van school makkelijk te beheren.
- Periode: 1ste semester 2026–2027
- Voor wie: Basisschool t'Grafiekje, Tongerlo
- Context: Schoolproject in team, Thomas More Geel
- Mijn rol: Front-end, back-end en CI/CD
- Technologie: Angular, .NET, CI/CD
- Link: https://grafiekje-dev.pages.dev/
- Beelden: 1 (`/images/projecten/`)

### 7. Natuur & landschap
- Soort: Fotografie - persoonlijk
- Wat: Waar het begon: landschappen, van de Hoge Kempen tot de kust.
- Jaar: 2025
- Waar: Nationaal Park Hoge Kempen, Oostende, Malle, Wechelderzande, Zoersel
- Camera: Sony A7 III
- Bewerking: Lightroom
- Beelden: 9 (`/images/natuur/`)

### 8. Malmedy
- Soort: Fotografie - persoonlijk
- Wat: Een volledige dag in Malmedy, door mijn lens.
- Waar: Malmedy, Ardennen
- Voor wie: Persoonlijk project
- Camera: Sony A7 III
- Bewerking: Lightroom Classic
- Link: https://www.pexels.com/nl-nl/@maarten-ceulemans-1837879676/
- Beelden: 7 (`/images/`)

## Over mij
- **Doel:** de persoon achter de projecten leren kennen. Persoonlijk, geen tweede cv.
- **Voor wie:** klanten die willen weten met wie ze werken.
- **Kernboodschap:** student toegepaste informatica met een passie voor webdesign en fotografie, die droomt van fotograferen voor artiesten en agency's.
- **Secties, in deze volgorde:**
  - **Kop (donker):** "Hallo, ik ben Maarten", met mijn portret in avondlicht en links naar contact en cv.
  - **Mijn verhaal (licht):** "Van landschap naar podiumlicht", mijn eigen tekst van mcvisuals.be, plus mijn zinnen over werk en mijn droom. Met een beeldpaar van Malmedy en Hellow Yellow.
  - **Tussen de crowd (donker):** 3 eventfoto's. Laat zien waar ik sta als ik fotografeer.
  - **Opdrachten (grijs):** websites en fotografie, elk met een link naar het formulier.
  - **Buiten werk en school (licht):** hardlopen, fitness, reizen (uit mijn cv), met foto's uit Malmedy.
  - **Mijn gear (licht):** camera, lenzen, bewerking, ontwerp, development.
- **Primaire actie:** neem contact op. Daarnaast een link naar het cv.

## Contact
- **Doel:** makkelijk contact opnemen voor de juiste reden: een website of een fotografieopdracht.
- **Voor wie:** iedereen die na de projecten wil samenwerken. Elke pagina eindigt hier, en de knop Contact staat in de kop.
- **Kernboodschap:** kies waarvoor je me contacteert, ik antwoord via e-mail.
- **Formulier in 2 stappen**, met een stappenbalk:
  1. Waarvoor: website of fotografie, als twee grote keuzekaarten.
  2. Jouw bericht: bij fotografie eerst soort event, datum en locatie (optioneel). Voor websites een optionele keuze over de opdracht. Daarna naam, e-mail en bericht, met een hint die past bij de keuze. Samenvatting van de aanvraag en contactgegevens. Knop terug naar stap 1.
  - Via `?reden=website` of `?reden=fotografie` (EN: `?reason=website|photography`) start je meteen in stap 2.
  - Op de PHP-host werkt de POST ook zonder JavaScript. De statische versie opent een concept in de mailapp met JavaScript. Direct mailen kan altijd via de link.
  - Statussen: leeg/fout per veld, laden, fout bij verzenden, verzonden.
- **Gegevens:**
  - E-mail: info@mcvisuals.be
  - Telefoon: +32 468 23 08 22
  - LinkedIn: linkedin.com/in/maarten-ceulemans
  - Instagram: instagram.com/maartencmans
  - Locatie: Wechelderzande (Lille), België
- **Primaire actie:** bericht versturen.

## cv
- **Doel:** in één oogopslag werk en opleiding zien, en het cv als pdf downloaden.
- **Voor wie:** wie mijn achtergrond wil kennen voor ze me een opdracht geven, of het cv wil doorsturen.
- **Kernboodschap:** ik werk al sinds 2022 naast mijn studie, en studeer Toegepaste Informatica.
- **Opbouw:** contactgegevens en snelkoppelingen bovenaan, werkervaring en opleiding als tijdlijn (nu bovenaan), skills, talen en extra in de zijkolom. Geen pdf-viewer: die werkt slecht op gsm.
- **Primaire actie:** cv downloaden.
- **Bestand:** `CV_Maarten_Ceulemans_2026.pdf`

## Ontbreekt
| Wat | Van wie |
|---|---|
| Screenshots van Grafiekje na inloggen | Maarten (testaccount of eigen screenshots) |
| Link naar de Grafiekje-repo: repo is privé, link staat niet op de site | Maarten / docent |
| Toestemming van de organisatoren om eventfoto's op het portfolio te tonen (ze staan al op mcvisuals.be) | Maarten |
| Sportfoto's: niet gevonden in `G:\Edited`, daarom staat er geen sportproject | Maarten |
| Jaartal van de eventfoto's en van het huwelijk (nu weggelaten) | Maarten |
| Startdatum van mcvisuals.be (nu: "Loopt nog") | Maarten |
| Resultaten van de gebruikerstest voor het ontwerpverslag | Maarten, met 1 of 2 testpersonen |

## Bronnen
- Alle foto's: Maarten Ceulemans (MC Visuals). Eventfoto's uit `G:\Edited`, Malmedy uit eigen reeks.
- Screenshots van debourgondier.be, mcvisuals.be en grafiekje-dev.pages.dev: gemaakt van de live sites, december 2026.
- Kaartbeelden (`images/kaarten/`): bijgesneden foto's en schermopnamen uit hetzelfde materiaal, samengesteld met Pillow en ImageMagick.
- Teksten: eigen teksten, uit mijn cv 2026 en dit bestand. Engelse versie: vertaald met Claude (Opus 5.5), nagelezen door mij.
- Lettertypes: Anton en Inter (Google Fonts, SIL Open Font License).
- Logo: MC-Visuals-logo, eigen ontwerp, gekopieerd uit mijn MC-Visuals-site (`images/logo/`).
- Stijl: gebaseerd op mijn eigen sites mcvisuals.be en portfolio.mcvisuals.be.
- Teksten van mijn eigen site mcvisuals.be: "Ik sta tussen de crowd en naast de decks", "Van landschap naar podiumlicht" (Over mij) en "Geen pose-fotografie. Ik wacht op het echte moment en leg dat vast."
- Foto's van het huwelijk van Jolien & Philip: met hun toestemming.
- Iconen (`images/icons.svg`): eigen eenvoudige lijn-iconen, gemaakt met Claude.
