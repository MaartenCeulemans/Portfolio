# AGENTS.md - Portfolio

Werkafspraken voor mij en voor AI-tools die aan deze site werken.

## Project
Portfolio van Maarten Ceulemans, live op portfolio.mcvisuals.be.
Lezers: bedrijven en verenigingen die een website zoeken, en artiesten, agencies, organisatoren en koppels die een fotograaf zoeken. Ze willen snel echte projecten en contactgegevens zien.
Structuur en inhoud: zie `content.md`. Opdracht en doel: zie `brief.txt`.

## Hoe de site gebouwd wordt
- Statische HTML. Alle inhoud staat in de HTML die de server stuurt. JavaScript voegt enkel gedrag toe (filter, formulier), nooit inhoud.
- Bronbestanden staan in `src/`:
  - `src/layout.html`: kop, navigatie en voet van elke pagina.
  - `src/pages/nl/` en `src/pages/en/`: enkel de `<main>` van elke pagina, met bovenaan front matter (`title`, `description`, `nav`, `alt`).
- `python build.py` schrijft de pagina's naar de root (NL) en `/en/` (EN), plus doorverwijzingen voor oude adressen. Bewerk nooit de gegenereerde `.html`, altijd `src/`.
- Geen frameworks of build-tools: geen React, Vite, Tailwind of npm. Enkel HTML, CSS, een beetje JavaScript en `build.py`.
- Een nieuwe pagina = een bestand in `src/pages/nl/` én in `src/pages/en/`, met elk een `alt` die naar de andere taal wijst.
- Paden altijd absoluut vanaf de root: `/css/...`, `/images/...`.

## Design system
Stijl: de donkere basis, het koraal en het foto-mozaïek van mcvisuals.be, gecombineerd met de lichte secties, Anton-koppen, stiplabels en de grote e-maillink van portfolio.mcvisuals.be. Logo: het MC-Visuals-logo uit `images/logo/` (kopie van de MC-Visuals-site, niet aanpassen).
- **Tokens:** `css/tokens.css`. Het enige bestand met kleurcodes, lettertypes, px of rem. Herhaal de waarden nergens anders, ook niet hier.
- **Componenten en layout:** `css/styles.css`, enkel met `var(--...)`.
- **Breekpunten:** CSS-variabelen werken niet in `@media`. Daarom staan de vier breekpunten als `em` in `styles.css`: 65.625em, 53.125em, 40em en 23.75em (1050, 850, 640 en 380 px). Geen andere breekpunten bijmaken; liever flex-wrap en auto-fit.
- Controle: `grep -nE "#[0-9a-fA-F]{3}|[0-9]px|[0-9]rem" css/styles.css` geeft niets terug. Ook geen `style=""` in HTML.
- Welke token wanneer:
  - `--color-dark`, `--color-on-dark`, `--color-on-dark-muted`: kop, voet, `.hero`, `.page-hero` en `.section--dark`.
  - `--color-bg` en `--color-surface`: lichte secties. Wissel licht en donker af, nooit twee donkere secties na elkaar.
  - `--color-accent` (koraal): knopachtergrond, stip van `.label`, focusring, accent op donker. Nooit als tekst op licht.
  - `--color-accent-text`: koraal als tekst op licht (techniek bij projecten, datums, hover van links, het punt `.accent` achter koppen in lichte secties).
  - Nieuwe tokens krijgen een naam volgens hun rol, met een van deze voorvoegsels: `--color-`, `--font-`, `--space-`, `--size-`, `--radius-`, `--shadow-`, `--duration-`, `--motion-`, `--line-height-`, `--letter-spacing-`, `--opacity-`, `--scale-`, `--position-`. Dus `--color-mockup-catering`, niet `--beige`.
  - `--color-on-accent`: tekst op een koraal knop. Altijd donker, nooit wit.
  - `--font-heading` (Anton, hoofdletters) enkel voor h1-h3 en de e-maillink in de voet. `--font-body` (Inter) voor al de rest, ook labels en knoppen. Geen derde font.
  - Afstanden enkel via de `--space-*`-schaal.
- **Layout** (in `css/styles.css`, flex-wrap en auto-fit waar mogelijk; de kop, fotoreeks en projectkaarten wisselen op breedte):
  - Kop: logo-icoon + naam, navigatie, taal en Contact als omlijnde knop (`.nav__cta`). De knop telt niet als de ene `.btn` van het scherm.
  - Voet: `.invitation`, grote e-maillink, `.socials` met iconen, onderaan copyright en pagina's.
  - `.page-hero`: donkere kop van elke pagina behalve home, met `.label`, `h1` en `.lead`. Optioneel `.page-hero__photo` (portret).
  - `.hero`: enkel op home. Titel links, foto rechts. `.reel` wisselt de foto via knoppen of pijltjestoetsen, nooit automatisch. Op gsm staat de foto onder de tekst.
  - `.section`, `.section--surface`, `.section--dark`: secties. `.section-head` voor label + titel + link rechts.
  - `.split` met `.split__main` en `.split__side`: inhoud met grijze zijkolom (feiten, contact, skills).
  - `.banner`: brede foto of screenshot onder een `.page-hero`.
- **Componenten** (elk met hover, focus, disabled en fout waar dat kan):
  - `.btn`: koraal, zinskapitalen. Eén `.btn` per scherm, de rest is `.link-arrow` (tekstlink met pijl).
  - `.label`: kleine hoofdletters met een koraal stip ervoor, boven elke titel. `.label--plain` zonder stip, in projectkaarten.
  - `.project`: soort en titel met klikbare kaart. `.project-cover` voor fotografie en `.devices` voor gecombineerde desktop- en gsm-weergave van sites, ook in `.case`. Alleen bij websites volgt de technologie.
  - Projectpagina: `.page-hero` met `.meta` (feiten op één rij), daarna `.story` (blokken naast elkaar), daarna `.gallery` met lightbox.
  - `.gallery` + `.lightbox`: elke foto is een link naar het grote beeld (`data-lightbox`). Screenshots (zonder `.gallery--photo`) worden volledig getoond in 16:10 op donker, foto's worden bijgesneden. JavaScript opent een `<dialog>` met vorige/volgende/sluiten en pijltjestoetsen; zonder JavaScript opent de foto gewoon. `build.py` voegt het dialoogvenster uit `src/lightbox.<taal>.html` toe bij `data-lightbox`. Op een aanraakscherm wissel je ook met een horizontale veeg.
  - `.timeline`: werk en opleiding op de cv-pagina. Huidige stap met `.timeline__item--now`.
  - `.steps`, `.form-step`, `.choices--cards`: contactformulier in 2 stappen. Huidige stap via `aria-current="step"`. `.review` vat de geselecteerde gegevens samen zonder ze op te slaan.
  - `.cards`, `.photo-row`: korte blokken (hobby's, gear) en een rij foto's, op Over mij.
  - `.mosaic`: foto-mozaïek op donker. Eerste foto `.mosaic__big`, daarna 4 foto's.
  - `.path`: blok met lijn erboven, voor "website" en "fotograaf".
  - `.chip`, `.facts`, `.pairs`: skills, feiten van een project, talen.
  - `.icon`: functioneel icoon uit `images/icons.svg` (`<svg class="icon" aria-hidden="true"><use href="/images/icons.svg#mail"></use></svg>`). Altijd met zichtbare tekst of een `.visually-hidden` label ernaast.
  - `.field`, `.choice`: formuliervelden als grijze vlakken (`--color-field`) met een lijn onderaan, koraal rand bij focus. Fout via `aria-invalid="true"` en `.field__error`.
  - `.notice`: status van het formulier (laden, fout, gelukt), in een `aria-live`-zone.
- Nieuwe component: eerst kijken of een bestaande volstaat. Anders toevoegen in `css/styles.css` met enkel tokens, en hier een regel bijzetten.

## UI-principes
- Wat samenhoort, staat dicht bij elkaar
- Tekst links uitgelijnd op één rand
- Contrast min. 4,5 : 1, klikzones min. 44 px (`--size-target`)
- Knoppen: border-radius via `--radius-button`
- Eén primaire actie per scherm
- Elke pagina werkt van 320 px breed tot desktop, en op 200 % zoom
- Elke foto heeft een alt-tekst die zegt wat je ziet, niet "foto 1"
- Alles werkt met het toetsenbord, met een zichtbare focus
- Geen hamburgermenu: de navigatie loopt op gsm door op een tweede regel

## Anti-slop
- Geen verlopen (gradients), ook niet over foto's: een effen overlay of tekst naast de foto
- Geen verzonnen informatie, ook niet in teksten
- Geen verzonnen cijfers, logo's of reviews. Het enige cijfer is "12 events", uit mijn cv
- Geen sectienummers (geen 01, 02, 03). Enkel de teller van de fotoreeks op home (01 - 04) toont nummers
- Geen icon fonts of decoratieve iconen. Enkel functionele iconen uit `images/icons.svg` bij contactgegevens, sociale media en de downloadknop. Pijlen in `.link-arrow` zijn tekens (→), geen iconen
- Geen bewegende tekstbanden (marquee) of animaties bij het scrollen
- Velden die in `content.md` onder "Ontbreekt" staan, laat je weg. Je vult ze niet zelf in
- Geen "Reageert binnen 24 uur" of andere beloftes die nergens staan

## Schrijfstijl
Stem: nuchter, met een droog randje. Eerlijk, niet bescheiden.
Toon: informeel, maar professioneel. Zonder emoji's. In de ik-vorm. Met een klein beetje humor.
Teksten komen uit `content.md` of mijn cv. Verzin er geen bij zonder toestemming.
- Knopteksten beginnen met een werkwoord: "Bekijk mijn projecten", "Verstuur bericht", "Download cv".
- Foutmeldingen zeggen wat er misging én wat je moet doen: "Vul je e-mailadres in, bv. naam@voorbeeld.be".
- Projecttitels: de naam van het project, geen slogans.
- Engelse teksten zijn een vertaling van de Nederlandse, geen nieuwe inhoud.

### Schrijf zoals deze zinnen
- "Ik werk momenteel voor een traiteursbedrijf, dit doe ik met alle plezier en bijkomende verantwoordelijkheid."
- "Het begon met landschappen. Veel kilometers wandelen, wachten tot de lucht opentrok, terugkomen als het niet klopte."
- "Als mensen vragen wat mijn droom is, antwoord ik niet met een job, maar met echte doelen en passie. Ik zou het zo beschrijven, ik droom ervan om later een professionele fotograaf te worden voor artiesten en agency's."

### Zeg dit, niet dat
- "5 projecten", niet "tientallen innovatieve oplossingen"
- "ik maakte", niet "ik creëerde"
- "ik fotografeer", niet "ik vang unieke momenten"
- "werkt op gsm", niet "een naadloze ervaring"

## Foto's
- Eventfoto's: `images/events/`, max. 2000 px breed, JPEG kwaliteit 80. Bron: `G:\Edited`.
- Screenshots van projecten: `images/projecten/`.
- Altijd `width` en `height` op `<img>`, en `loading="lazy"` behalve voor de eerste foto van een pagina.

## Online zetten
- Push naar `main` zet via `.github/workflows/deploy.yml` (FTP) alle bestanden online die sinds de vorige push veranderden, en verwijdert online wat uit de repo verdween. `src/`, `docs/`, `screenshots/`, `build.py`, `brief.txt` en `.md`-bestanden gaan niet online. De workflow stopt als `python build.py` nog iets zou wijzigen, en controleert achteraf of elk bestand online gelijk is aan de repo. Manueel starten (Run workflow) zet alle bestanden online. De FTP-gegevens staan als secrets in GitHub.
- Draai eerst `python build.py` en commit de gegenereerde pagina's mee.
- Het contactformulier stuurt via `contact-handler.php` naar info@mcvisuals.be. Online verstuurt het formulier echt; lokaal (localhost, 127.0.0.1, `.test` of een bestand) opent `js/main.js` na de controle een e-mailconcept in je mailapp. Zonder JavaScript werkt de POST naar PHP gewoon.

## Ontwerpverslag
- `ontwerpverslag.md` met de drie verkende richtingen (`docs/index.jpg`, `docs/split.jpg`, `docs/podium.jpg`) en de schermafbeeldingen voor/na in `screenshots/`.
