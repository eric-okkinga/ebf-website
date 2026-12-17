# EBF website — Economic Board Fryslân

**Online bekijken:** https://eric-okkinga.github.io/ebf-website/

Werkende homepage, nieuwsoverzicht en berichtpagina's op basis van de Figma-pagina "Homepage ontwerp — huisstijl route A" (desktop en mobiel).
Statische HTML, CSS en JavaScript, zonder frameworks of buildstap.

## Bekijken
Online via GitHub Pages: https://eric-okkinga.github.io/ebf-website/ (wordt automatisch bijgewerkt na elke push naar `main`).

Lokaal: open de map in een webserver, bijvoorbeeld:

```bash
python3 -m http.server 8765
```

en ga naar http://localhost:8765. (Dubbelklikken op index.html werkt ook, maar beelden en lettertypes laden dan soms niet.)

## Opbouw
- `index.html` — alle secties van de homepage, met de teksten uit Figma
- `nieuws.html` — nieuwsoverzicht (zelfde header, footer, stijl en script als de homepage)
- `nieuws-*.html` — één pagina per bericht (8 stuks)
- subpagina's per rubriek (`economische-opgave.html`, `blue-delta.html` enz.) — zie "Menu en subpagina's" hieronder
- `tools/menu.py` — zet het hoofdmenu, het footermenu en de rubrieksnavigatie op alle pagina's gelijk
- `css/styles.css` — huisstijltokens (kleuren, typografie, afrondingen), layout, animaties en responsieve regels
- `js/main.js` — header, mobiel menu, scroll-animaties, tellers en formuliercontrole
- `assets/` — logo's (route A), pictogrammen, decoraties (SVG, exact uit Figma), foto's, portretten en de herovideo

## Menu en subpagina's (december 2026)
- Menustructuur volgens EBF (mail van 16 december 2026): **Wat doet EBF** (Economische opgave, Blue Delta), **Waar we aan werken** (Strategische thema's, Friese speerpunten), **Programma's** (MKB-ondersteuning, Vestigingskracht, Human capital, Vitale economie, Verbonden programma's), **Board & organisatie** (RvT, RvA en Board; Organisatie EBF) en **Nieuws & agenda** (`nieuws.html`).
- Desktop: elke rubriek klapt uit bij aanwijzen, klikken of met het toetsenbord (Escape sluit), met per pagina een korte omschrijving. Tablet en mobiel: menupaneel waarin de rubrieken openklappen; de rubriek van de huidige pagina staat al open. Tussen 1180 en 1440 px staat de knop "Breng een vraagstuk in" niet in de header (hij past daar niet naast het menu), wel op de pagina's zelf.
- **Menu aanpassen:** wijzig `MENU` in `tools/menu.py` en draai `python3 tools/menu.py`. Het script vervangt de blokken tussen `<!-- menu:start/end -->`, `<!-- footer-nav:start/end -->` en `<!-- rubriek:start/end -->` in alle pagina's. De actieve pagina komt uit `<meta name="ebf:pagina">`. Ontbrekende subpagina's maakt het aan als tijdelijke pagina.
- **Sjabloon:** `economische-opgave.html` (tekst uit jaarplan H1): blauwe kop met kruimelpad, rubriek, titel, intro en knoppen naar de andere pagina's in de rubriek; breed beeld; intro met kerncijfer; cijferband (tellers); kernzin met toelichting; context met kaarten; Verder lezen; oproep Breng een vraagstuk in. Beelden voor subpagina's staan in `assets/img/sub/`.
- **Blue Delta** (`blue-delta.html`, tekst uit jaarplan H2): missie 2030, de vier bouwstenen (overzicht met ankers, daarna per bouwsteen beeld en tekst om en om) en een blok met de doorverwijzing naar de Blue Delta Monitor (bluedeltamonitor.nl).
- **Friese speerpunten** (`friese-speerpunten.html`, tekst uit jaarplan 5.1): rol van EBF, circulariteit als vlaggenschip, de twee clusters met elk twee pijlers (zelfde opbouw als de bouwstenen van Blue Delta) en de acties voor 2027.
- **MKB-ondersteuning** (`mkb-ondersteuning.html`, tekst uit jaarplan 5.2): twee kerncijfers, Ynbusiness als mkb-lijn van EBF, vier thema's, de vier pijlers voor 2027 en een contactblok met doorverwijzing naar ynbusiness.nl.
- **Strategische thema’s** (`strategische-themas.html`, jaarplan H2): de drie thema’s innovatie, productiviteit en human capital, met verwijzingen naar de programma’s. De doelen per thema volgen (samen met de Board).
- **Vestigingskracht** (`vestigingskracht.html`, jaarplan 5.3): vier kerncijfers, de stip op de horizon 2035, drie pijlers met per pijler de acties 2027 en contact (Justin Rienks).
- **Human capital** (`human-capital.html`, jaarplan 5.4): Friese Talentstrategie, samenwerking, drie pijlers, acties 2027, WRK.frl/ en Talenthouse, en contact (Vincent Kersten).
- **Vitale economie** (`vitale-economie.html`, jaarplan 5.5): rol van EBF, twee pijlers, de allianties VKAF, TAF en FVA, nieuwe allianties en contact (Marjan Soepboer).
- **Verbonden programma’s** (`verbonden-programmas.html`, jaarplan 5.6): Founded, EuropaPact Fryslân en het Onderwijsakkoord Fryslân.
- **RvT, RvA en Board** (`board.html`, jaarplan H3 en bijlage 1): drie lagen (richting, organiseren, handelen), de leden van de Raad van Advies en de Board (met initialen; foto’s volgen) en een plek voor de Raad van Toezicht (tekst volgt).
- **Organisatie EBF** (`organisatie.html`, jaarplan H3, H4 en H6): uitvoeringsorganisatie, werkwijze in vijf stappen, achterban, schaalniveaus, van netwerkorganisatie naar strategisch platform, jaardoelen 2027 en bedrijfsvoering.

## Doelgroepkiezer en jaarplan
- **Ik ben…** (in de Programma's-sectie, onder de carrousel): kies Ondernemer, Onderwijs en kennis, Overheid of Talent. De carrousel erboven toont dan alleen de programma's voor die doelgroep; "Toon alle programma's" of nogmaals klikken zet het filter uit.
- **Jaarplan 2027** (na Impact): cover, korte intro, "Lees de verhalen" en "Download het jaarplan (pdf)".
- Beide blokken staan ook in Figma (pagina "Homepage ontwerp — huisstijl route A", desktop en mobiel).

## Nieuws & agenda
- Een swipebare rij: op desktop drie artikelen in beeld, de rest via swipen, scrollen met het trackpad, slepen met de muis of de pijlknoppen rechtsboven. Op mobiel steekt het volgende artikel net in beeld.
- Zes artikelen. De eerste drie komen uit Figma; de laatste drie zijn voorbeeldberichten met beelden uit het jaarplan (Jaarplan 2027, Bodemcampus, netwerkavond Ynbusiness). Titels en datums zijn placeholders.
- Onderaan staat de knop "Bekijk al het nieuws", die naar `nieuws.html` gaat.

## Nieuwsoverzicht (`nieuws.html`)
- Blauwe kop met kruimelpad, filterknoppen (Alles, Nieuws, Agenda, Publicaties) en een raster van drie kolommen. Het nieuwste zichtbare bericht staat groot bovenaan, ook na filteren.
- Direct linken naar een filter kan met `nieuws.html#agenda`, `#nieuws` of `#publicatie`; de footerlinks Nieuws, Agenda en Publicaties doen dat al.
- Acht berichten, nieuwste eerst. Alle titels, samenvattingen en datums zijn placeholders.

## Berichtpagina's (`nieuws-*.html`)
- Per bericht: blauwe kop met kruimelpad, soort, titel en datum; een groot beeld; de tekst met intro, tussenkoppen, opsommingen en eventueel een citaat; en een kolom met (afhankelijk van de soort) een blok met datum/tijd/locatie en "Meld je aan", een downloadknop en/of een link naar de website van het programma. Daaronder delen via LinkedIn of link kopiëren, en "Meer uit het collectief" met drie andere berichten.
- De homepage-rij en het overzicht linken naar deze pagina's.
- De teksten zijn placeholders, zoveel mogelijk gebaseerd op `Tekst jaarplan EBF 2027.docx`. Tijd en locatie van de bijeenkomsten staan op "Volgt"; de downloadknoppen hebben nog geen pdf.
- De grote beelden staan in `assets/img/nieuws/`. Die van de drie Figma-berichten komen in hoge resolutie uit Figma; de andere uit het jaarplan.

## Programma's
- Een swipebare rij, net als Nieuws & agenda: op desktop vier programma's in beeld (tablet twee, mobiel één met de volgende net in beeld), verder via swipen, slepen of de pijlknoppen naast de kop. De doelgroepkiezer filtert de rij en zet hem terug naar het begin.
- Beide carrousels gebruiken dezelfde code in `js/main.js` (`data-carousel`, met knoppen `data-carousel-prev` / `data-carousel-next`).

## Programma-popup
- Klik op een programmakaart (of "Lees meer") en er opent een popup met een beeld, de omschrijving van het programma en een knop naar de website. Sluiten kan met het kruisje, de Escape-toets of een klik naast de popup.
- Het beeld is pagina 4 uit `Ontwerp_Jaarplan_4_VersieA.indd` (`assets/img/programma-beeld.webp`), voor alle programma's hetzelfde.
- Teksten en url's staan in `index.html` in het blok `programma-data` en zijn eenvoudig aan te passen. De teksten komen uit `Tekst jaarplan EBF 2027.docx`, behalve die van Friese Kansen'24 en de Verkiezing Friese Onderneming van het Jaar: daarvoor stond geen tekst in het jaarplan, dus die zijn een voorstel.
- Url's (gecontroleerd op 30 november 2026): wrk.frl, ynbusiness.nl, bodemcampus.nl (de site is nog leeg, "in aanbouw"), taf.frl, friesekansen.nl en bluedeltamonitor.nl (voor de Staat van het MKB). Voor Human Capital en de Verkiezing Friese Onderneming van het Jaar is geen eigen website gevonden; daar staat "De website volgt."

## Portretten
- De portretten bij "De mensen achter de beweging" zijn vrijstaand (`assets/img/portret-*.webp`, met transparantie), gemaakt van de bestanden in `ASSETS/Portretten_vrijstaand` (800×1200, omgezet naar 600 px breed). Ze staan op hetzelfde verloop en dezelfde ruit als de tegels van Vier opgaven: Hans-Paul op lichtblauw (Talent), Mascha op donkerblauw (Innovatie) en Vincent op groen (Vestigingsklimaat).
- De oude foto's met de hoekige chevron-achtergrond (`portret-*.jpg`) staan er nog, maar de site gebruikt ze niet meer.

## Animaties
- **Hero-beeld:** drie keyvisuals uit het jaarplan 2027 (Okkinga Preview › Keyvisuals, beeld 1, 3 en 5: boer, haven en laadpaal, lab; bron `2600930-EBF-Jaarplan_2027/HTML_Test_H1-H2/assets/kv2`). Ze wisselen elkaar doorlopend af: de ene bouwt zich op in ruitlagen, na een korte pauze komt de volgende er op dezelfde manier overheen (elke 3,5 seconde, in `js/main.js`). De herhaling pauzeert als de header uit beeld is of het tabblad niet zichtbaar is. Lagen in `assets/img/kv/` (`boer-*`, `haven-*`, `lab-*`); het podium van 1920×1080 schaalt mee met de header (`js/main.js`). De herovideo (`assets/video/`) wordt niet meer gebruikt. Bij "Verminder beweging" staat meteen de laatste keyvisual (lab) stil in beeld.
- **Hero (openingsmoment):** de concentrische ruiten van de rimpeling dijen uit vanuit één punt, daarna komt de pay-off regel voor regel in beeld. Bij verder scrollen groeit de rimpeling mee.
- **Blue Delta (vier bouwstenen):** een kleine ruit groeit tijdens het scrollen uit tot ringen; de lijnen boven de vier bouwstenen lopen mee.
- **Lagenband:** de chevrons schuiven per laag binnen.
- **Impact:** de kerncijfers tellen op.
- **Reactie op de bezoeker:** in knoppen schuiven de drie pijltjes bij aanwijzen iets naar rechts, na elkaar (eerst de rechtse, dan de middelste, dan de linkse); pijltjes in links schuiven mee, tegels en foto's bewegen licht bij aanwijzen, de header wordt compact en verdwijnt bij omlaag scrollen.
- Bij de systeeminstelling "Verminder beweging" staan alle animaties uit.

## Maten
- Alle maten in `css/styles.css` staan in `rem` (1rem = 16px bij de standaardinstelling van de browser), breakpoints in `em`, afspatiëring in `em`. Zo schaalt de hele site mee als een bezoeker de lettergrootte in de browser groter zet.
- Uitzondering: `transform-origin` van de herorimpeling staat in SVG-eenheden (view-box), niet in CSS-pixels.
- Afspatiëring: Neue Haas Regular +1% (`.01em`); de omschrijvingen in de lagenband en de tekst in het Waarom-blok +2% (`.02em`). Medium en Le Monde Courrier hebben hun eigen waarde.
- Lichte tekst op donker (hero, Waarom, tegels, lagenband, contact, footer, gevulde knoppen) gebruikt de standaard-rendering van de browser, zodat Regular niet dunner oogt dan hij is. Donkere tekst op licht blijft `antialiased`.

## Lettertypes
Neue Haas Grotesk Display Pro en Le Monde Courrier worden nu gebruikt zoals ze lokaal geïnstalleerd zijn (Adobe Fonts).
Voor de livegang: een Adobe Fonts-webproject aanmaken en de kit-link in `index.html` opnemen. Zonder die letters valt de site terug op Helvetica Neue en Georgia.

## Nog niet in deze versie
- Doelgroepen per programma zijn een voorstel (`data-voor` in index.html), laten controleren door EBF
- Popup-teksten van Friese Kansen'24 en de Verkiezing Friese Onderneming van het Jaar, en de url's van Human Capital en de Verkiezing: laten aanvullen of controleren door EBF
- De downloadknop van het jaarplan heeft nog geen pdf; de cover komt uit Ontwerp_Jaarplan_4_VersieA
- Zeven subpagina's (Economische opgave, Blue Delta, Friese speerpunten en MKB-ondersteuning zijn uitgewerkt), zoekfunctie en een CMS
- Echte koppelingen: links naar opgaven en programma's zijn nu placeholders (`#`)
- Versturen van het formulier: de controle werkt, het verzenden moet in de bouw worden gekoppeld

## Correcties Okkinga Preview (9 december 2026, verwerkt 14 december)
- Wat wij zijn → Blue Delta met de vier bouwstenen (jaarplan H2).
- Waarom → De economische opgave, met de woorden van jaarplan H1 en een knop naar het jaarplan (nu naar `#jaarplan`, tot de online versie van het jaarplan een eigen adres heeft). Nieuwe foto: luchtfoto van de industriehaven van Harlingen (Hesmerg, uit de aangeleverde jaarplanbeelden).
- Wat EBF doet → kop en intro met de woorden van jaarplan H4 ("Van netwerkorganisatie naar strategisch platform").
- Opgaven heten nu Human capital, Innovatie, Vestigingsklimaat en Productiviteit.
- Nieuw logo WRK.frl (blauw-groen, `assets/logos/wrk.webp`) op de programmakaart en in de popup.
