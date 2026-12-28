# AGENTS.md - Portfolio

## Project
Portfolio van Maarten Ceulemans, op portfolio.mcvisuals.be.
Lezers: bedrijven en verenigingen die een website zoeken, en artiesten, agencies, organisatoren en koppels die een fotograaf zoeken. Ze willen snel echte projecten en contactgegevens zien.
Structuur en inhoud: zie `content.md`. Opdracht: zie `brief.txt`. Keuzes: zie `ontwerpverslag.md`.

## Hoe bouwen
- Enkel HTML, CSS, een beetje JavaScript en `build.py`. Geen React, Vite, Tailwind of npm
- Pas enkel bestanden in `src/` aan, daarna `python build.py`. De `.html` in de root en in `/en/` worden overschreven
- `src/layout.html` is de kop en voet, `src/pages/nl/` en `src/pages/en/` zijn de pagina's
- Een nieuwe pagina maak je in het Nederlands en in het Engels. Bovenaan staan `title`, `description`, `nav` en `alt`, en `alt` wijst naar de andere taal
- Alle inhoud staat in de HTML. JavaScript doet enkel de filter, het formulier, de fotoreeks en de lightbox
- Paden beginnen met een schuine streep: `/css/...`, `/images/...`

## Design system
- Kleuren, lettertypes en maten staan enkel in `css/tokens.css`. In `css/styles.css` gebruik je `var(--...)`
- Controle: `grep -nE "#[0-9a-fA-F]{3}|[0-9]px|[0-9]rem" css/styles.css` geeft niets terug. Ook geen `style=""` in HTML
- Breekpunten kunnen geen variabele zijn. Gebruik enkel 65.625em, 53.125em, 40em of 23.75em
- Een nieuwe token heet naar wat hij doet: `--color-mockup-catering`, niet `--beige`
- `--color-dark` met `--color-on-dark`: kop, voet en secties met foto's
- `--color-bg` en `--color-surface`: secties om te lezen. Nooit twee donkere secties na elkaar
- `--color-accent`: knoppen en focus. Nooit als tekst op licht, daar dient `--color-accent-text` voor
- `--color-on-accent`: tekst op een koraal knop, altijd donker
- `--font-heading` voor koppen en de e-mail in de voet, `--font-body` voor de rest. Geen derde font
- Afstanden enkel met `--space-...`
- Logo uit `images/logo/`, niet aanpassen

## Componenten
Kijk eerst of er al iets bestaat. Een nieuwe component krijgt hover, focus, disabled en fout waar dat kan, en een regel hier.

- `.btn`: de koraal knop, één per scherm. De rest is `.link-arrow`
- `.label`: klein titeltje boven een kop. Enkel als het iets toevoegt, zoals "Webdesign · klantproject"
- `.hero` met `.reel`: enkel op home. De foto's wisselen met de knoppen of pijltjestoetsen, nooit vanzelf
- `.page-hero`: donkere kop van alle andere pagina's
- `.section`, `.section--surface`, `.section--dark` met `.section-head`: een sectie met titel
- `.split`: inhoud met een zijkolom
- `.project`: projectkaart. `.project-cover` bij fotografie, `.devices` bij een website
- `.meta`, `.story`, `.pager`: gegevens, uitleg en vorig/volgend op een projectpagina
- `.gallery` met `data-lightbox`: beelden die je groot kan openen. Voor foto's ook `.gallery--photo`
- `.mosaic`, `.photo-row`: foto's op home en Over mij
- `.path`: keuze tussen website en fotograaf
- `.cards`: lijst met materiaal op Over mij
- `.timeline`, `.chip`, `.pairs`: cv
- `.steps`, `.form-step`, `.choice`, `.field`, `.review`: contactformulier. Een fout zet je met `aria-invalid="true"` en `.field__error`
- `.notice`: melding van het formulier, bij laden, fout en gelukt
- `.icon`: uit `images/icons.svg`, altijd met tekst of een `.visually-hidden` label

## UI-principes
- Wat samenhoort, staat dicht bij elkaar
- Tekst links uitgelijnd op één rand
- Contrast min. 4,5 : 1, klikzones min. 44 px
- Eén primaire actie per scherm
- Elke pagina werkt op 320 px breed en op 200 % zoom
- Elke foto heeft een alt-tekst die zegt wat je ziet
- Alles werkt met het toetsenbord, met een zichtbare focus
- Geen hamburgermenu, op gsm staat de navigatie op een tweede regel

## Anti-slop
- Geen verlopen (gradients). Enige uitzondering: de donkere overgang rond de foto op home
- Geen gekleurde woorden of punten in koppen, enkel de "&" op home
- Geen titeltje boven een titel als het hetzelfde zegt
- Geen pijl op knoppen of kaarten
- Geen verzonnen informatie, cijfers, logo's of reviews
- Geen beloftes die nergens staan, zoals "antwoord binnen 24 uur"
- Geen sectienummers
- Geen bewegende tekst of animaties bij het scrollen
- Wat in `content.md` onder "Ontbreekt" staat, laat je weg. Je vult het niet zelf in

## Schrijfstijl
Stem: nuchter, met een droog randje. Eerlijk, niet bescheiden.
Toon: informeel, maar professioneel. Zonder emoji's. In de ik-vorm. Met een klein beetje humor.
Teksten komen uit mijn cv, van mcvisuals.be of van mij. Verzin er geen bij zonder toestemming.

- Een knop begint met een werkwoord: "Bekijk mijn projecten"
- Een foutmelding zegt wat je moet doen: "Vul je e-mailadres in, bv. naam@voorbeeld.be"
- Een project krijgt zijn eigen naam als titel, geen slogan
- De Engelse tekst zegt hetzelfde als de Nederlandse

## Schrijf zoals deze zinnen
- "Ik werk momenteel voor een traiteursbedrijf, dit doe ik met alle plezier en bijkomende verantwoordelijkheid."
- "Het begon met landschappen. Veel kilometers wandelen, wachten tot de lucht opentrok, terugkomen als het niet klopte."
- "Als mensen vragen wat mijn droom is, antwoord ik niet met een job, maar met echte doelen en passie. Ik zou het zo beschrijven, ik droom ervan om later een professionele fotograaf te worden voor artiesten en agency's."

## Zeg dit, niet dat
- "8 projecten", niet "tientallen innovatieve oplossingen"
- "ik maakte", niet "ik creëerde"
- "ik fotografeer", niet "ik vang unieke momenten"
- "werkt op gsm", niet "een naadloze ervaring"

## Foto's
- Max. 2000 px breed, JPEG kwaliteit 80
- Eventfoto's in `images/events/`, screenshots in `images/projecten/`
- Altijd `width` en `height`, en `loading="lazy"` behalve bij de eerste foto van een pagina

## Online zetten
- Eerst `python build.py`, dan alles committen. Anders stopt `.github/workflows/deploy.yml`
- Een push naar `main` zet via FTP online wat veranderde, en verwijdert online wat uit de repo verdween
- `src/`, `docs/`, `screenshots/`, `build.py`, `brief.txt` en `.md`-bestanden gaan niet online
- Alles opnieuw online zetten kan op GitHub met "Run workflow". De FTP-gegevens staan daar als secrets
- Het formulier mailt via `contact-handler.php` naar info@mcvisuals.be. Lokaal opent het je mailprogramma
