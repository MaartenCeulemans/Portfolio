# Ontwerpverslag - Maarten Ceulemans

Dit is het verslag van mijn portfolio, portfolio.mcvisuals.be. De brief staat in `brief.txt`, de inhoud in `content.md` en mijn regels in `AGENTS.md`.

## 1. Voor wie is de site en wat moet de bezoeker kunnen doen?
Ik zoek opdrachten in webdesign en fotografie. Daarom heb ik twee soorten bezoekers:

- Bedrijven en verenigingen die een website zoeken. Zij willen zien welke sites ik al maakte en wat ik daar zelf aan deed.
- Artiesten, agencies, organisatoren en koppels die een fotograaf zoeken. Zij willen foto's zien van echte events.

De belangrijkste taak is voor beide dezelfde: een project vinden dat past bij wat ze zoeken, en mij daarna een bericht sturen.

## 2. Welke richtingen heb ik verkend?
Ik heb drie richtingen laten maken in Figma Make. Het zijn schetsen met mijn eigen foto's, nog geen werkende pagina's.

| A. Projectindex | B. Twee ingangen | C. Podium |
|---|---|---|
| ![Lichte lijst met projecten](docs/index.jpg) | ![Scherm in twee helften](docs/split.jpg) | ![Donkere kop met concertfoto](docs/podium.jpg) |
| Een lijst met projecten. Je vindt snel iets terug, maar mijn foto's krijgen weinig plaats. | Je kiest meteen tussen een website en een fotograaf. Wil je beide zien, dan moet je terug. | Een grote eventfoto bovenaan, daarna projecten van beide soorten. |

Ik koos C. In mijn brief staat dat bezoekers mijn projecten moeten kunnen bekijken, en bij C zie je meteen werk van mij. Het nadeel is dat de foto meer opvalt dan mijn websites. Daarom staat De Bourgondiër als eerste project op de homepage, dat is een website voor een klant.

Uit de andere twee nam ik ook iets mee. De keuze tussen website en fotograaf uit B staat lager op de homepage. De projectenpagina is een overzicht zoals A, maar dan met beelden en een filter.

Hieronder zie je mijn oude site, de versie voor Figma en de versie van nu.

![Homepage: oud, tussenversie en nu](docs/verslag/home-voor-tussen-na.jpg)
![Homepage op gsm: oud, tussenversie en nu](docs/verslag/gsm-voor-tussen-na.jpg)

## 3. Welke keuzes maakte ik zelf?

### De stijl
De eerste versie van AI volgde mijn cv. Het leek ook op een cv, en ik wou een website. Een tweede voorstel was strak en licht, maar dat was niet mijn stijl. Toen vroeg ik om mijn twee eigen sites te combineren, mcvisuals.be en portfolio.mcvisuals.be, met mijn eigen logo erbij.

Donker gebruik ik waar foto's staan, licht waar je moet lezen. Koraal is de kleur van MC Visuals, die staat vooral op de knoppen. De koppen zijn in Anton en de rest in Inter. Alle kleuren, letters en afstanden staan in één bestand, `css/tokens.css`.

### Alles kleiner
Op desktop stond alles veel te groot. Ik liet de koppen en de breedte verkleinen en meer naast elkaar zetten.

### De projecten
Eerst stonden er grote screenshots op de projectenpagina. Die liet ik weghalen. Daarna stond er enkel tekst, en dan zie je niet waarover het gaat. Nu krijgt elke kaart één beeld: een foto bij fotografie, een scherm en een gsm bij een website.

![Projectenpagina: oud, tussenversie en nu](docs/verslag/projecten-voor-tussen-na.jpg)

De pagina per project was te beknopt. Er staat nu bij wat de vraag was, hoe ik het aanpakte en hoelang het duurde, als ik dat weet. De beelden kan je groot openen.

![Projectpagina: tussenversie en nu](docs/verslag/projectpagina-tussen-na.jpg)

### Het contactformulier
De velden zagen er kaal uit, dus die zijn nu grijs. Het formulier heeft twee stappen. Eerst kies je website of fotografie, daarna krijg je de vragen die daarbij horen. Voor een event vraag ik bijvoorbeeld de datum en de locatie.

In het begin kon je mij ook contacteren voor een stage. Die zoek ik niet meer, dus dat is weg.

![Contact: tussenversie en nu](docs/verslag/contact-tussen-na.jpg)

### Wat ik van AI niet overnam
Sommige zinnen klopten niet, zoals "ik ken de zaak van binnenuit" en "5 projecten, allemaal af". Die staan er niet meer op.

Ik liet ook weghalen wat je op veel AI-sites ziet:

- een gekleurd punt of gekleurd woord in bijna elke kop
- een klein titeltje boven elke titel, dat hetzelfde zei
- een pijl op elke knop en elke kaart
- zinnen als "door mijn lens" en "klaar voor je website en sociale media"

AI haalde toen ook de donkere overgang rond de foto op de homepage weg. Die heb ik laten terugzetten.

![Homepage: voor en na het opkuisen](docs/verslag/opkuis-voor-na.jpg)

## 4. Wat liep er mis?
- Op een smal scherm van 320 px kon je opzij scrollen, door lange titels en de zijkolom. Lange woorden breken nu af.
- Koos je voor een website, dan zag je toch de velden voor datum en locatie. Dat was een fout in de CSS.
- De vraag "Wat heb je nodig?" kwam nooit mee in de mail, omdat het veld geen naam had in de code. Dat zat zo in de versie uit Figma Make.
- Figma Make gaf ook React en Tailwind mee. Voor deze site heb ik dat niet nodig, dus het is terug gewone HTML en CSS.
- Mijn AGENTS.md was door Figma Make vervangen door een standaardtekst. Mijn eigen regels staan er terug in.
- Er was enkel een pagina voor fout 404. Nu zijn er ook pagina's voor 403 en 500, telkens met links om verder te gaan.
- Als een foto niet laadde op gsm, bleef er niets over. Nu blijft de plaats van de foto staan, met de beschrijving.
- Op mijn eigen computer kan het formulier geen mail versturen. Daar opent het je mailprogramma. Op de echte site gaat het via PHP.

### Gebruikerstest
Ik heb de site zelf getest en ook door iemand anders laten testen. We keken of alles duidelijk is en makkelijk te vinden.

- Ikzelf: ik twijfelde even bij de filter van de projecten. De rest vond ik vlot terug.
- De andere tester: had nergens problemen.

Alles was makkelijk te vinden en de site zag er goed uit.

De filter heb ik daarna aangepast. Er stond "Development" op de knop, terwijl er "Webdesign" op de kaarten staat. Nu staat er "Websites en apps", met erbij hoeveel projecten je te zien krijgt.

![De filter voor en na de test](docs/verslag/filter-voor-na.jpg)

## Welke tools gebruikte ik?
- Claude Code (Claude Opus 5.5 en 5.6): de site bouwen, screenshots nemen, alles testen en vertalen naar het Engels. Ook de teksten van dit verslag, `content.md` en `AGENTS.md` zijn met Claude geschreven, op basis van mijn keuzes en antwoorden.
- Figma Make (met een model van OpenAI, welk juist zie ik niet): de drie richtingen en de eerste code van richting C.
- Python en ImageMagick: foto's bijsnijden, de vergelijkingen in dit verslag maken en de pagina's samenstellen.

Jolien en Philip gaven toestemming om hun huwelijksfoto's te tonen. De andere bronnen staan in `content.md`.
