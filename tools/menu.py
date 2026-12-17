#!/usr/bin/env python3
"""Hoofdmenu, footermenu en rubrieksnavigatie op alle pagina's gelijk houden.

De menustructuur staat hieronder in MENU (volgens de menustructuur van EBF, december 2026).
Het script vervangt in elke .html-pagina in de hoofdmap de blokken tussen
  <!-- menu:start --> ... <!-- menu:end -->
  <!-- footer-nav:start --> ... <!-- footer-nav:end -->
  <!-- rubriek:start --> ... <!-- rubriek:end -->   (alleen op subpagina's)
Welke pagina actief is, leest het uit <meta name="ebf:pagina" content="...">.
Subpagina's die nog niet bestaan, maakt het aan als tijdelijke pagina ("wordt uitgewerkt").

Gebruik:  python3 tools/menu.py
"""
from pathlib import Path
import html
import re

ROOT = Path(__file__).resolve().parent.parent
V = "2026-12-17b"  # cache-versie voor css/js op nieuwe pagina's

# rubriek-id, naam, [(pagina, titel, korte omschrijving, bron in het jaarplan)]
MENU = [
    ("wat-doet-ebf", "Wat doet EBF", [
        ("economische-opgave", "Economische opgave", "Brede welvaart vraagt een sterk economisch fundament.", "hoofdstuk 1"),
        ("blue-delta", "Blue Delta", "Gezamenlijke economische agenda, met de Blue Delta Monitor.", "hoofdstuk 2"),
    ]),
    ("waar-we-aan-werken", "Waar we aan werken", [
        ("strategische-themas", "Strategische thema’s", "Innovatie, arbeidsproductiviteit en talentontwikkeling.", "hoofdstuk 2"),
        ("friese-speerpunten", "Friese speerpunten", "Water, bodem, agrofood en circulaire materialen.", "hoofdstuk 5.1"),
    ]),
    ("programmas", "Programma’s", [
        ("mkb-ondersteuning", "MKB-ondersteuning", "Een toekomstbestendig mkb, met Ynbusiness.", "hoofdstuk 5.2"),
        ("vestigingskracht", "Vestigingskracht", "Bedrijventerreinen, bereikbaarheid en energie.", "hoofdstuk 5.3"),
        ("human-capital", "Human capital", "Talent ontwikkelen, aantrekken en behouden.", "hoofdstuk 5.4"),
        ("vitale-economie", "Vitale economie", "Allianties voor een vitale regionale economie.", "hoofdstuk 5.5"),
        ("verbonden-programmas", "Verbonden programma’s", "Founded, EuropaPact Fryslân en het Onderwijsakkoord.", "hoofdstuk 5.6"),
    ]),
    ("board-organisatie", "Board & organisatie", [
        ("board", "RvT, RvA en Board", "De mensen die richting geven aan de agenda.", "hoofdstuk 3 en bijlage 1"),
        ("organisatie", "Organisatie EBF", "De uitvoeringsorganisatie achter de beweging.", "hoofdstuk 3 en 6"),
    ]),
]
NIEUWS = ("nieuws", "Nieuws & agenda", "nieuws.html")

e = lambda s: html.escape(s, quote=False)
CARET = '<svg class="caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>'
AC = ' aria-current="page"'
CHEV = '<svg class="chev" aria-hidden="true"><use href="#i-chevrons"/></svg>'


def rubriek_van(pagina):
    for rid, naam, items in MENU:
        for p in items:
            if p[0] == pagina:
                return rid, naam, items, p
    return None


def menu_html(pagina):
    cur = rubriek_van(pagina)
    rows = []
    for n, (rid, naam, items) in enumerate(MENU, 1):
        is_cur = cur and cur[0] == rid
        links = []
        for pid, titel, oms, _ in items:
            aria = AC if pid == pagina else ''
            links.append(f'            <li><a href="{pid}.html"{aria}><span class="subnav__t">{e(titel)}</span><span class="subnav__d">{e(oms)}</span>{CHEV}</a></li>')
        rows.append(
            f'        <li class="main-nav__item{" is-current" if is_cur else ""}" data-sub>\n'
            f'          <button class="main-nav__top" type="button" aria-expanded="false" aria-controls="sub-{rid}">{e(naam)}{CARET}</button>\n'
            f'          <div class="subnav" id="sub-{rid}">\n'
            f'            <ul role="list">\n' + "\n".join(links) + '\n            </ul>\n          </div>\n        </li>')
    nid, nnaam, nhref = NIEUWS
    news_cur = pagina == "nieuws"
    rows.append(f'        <li class="main-nav__item{" is-current" if news_cur else ""}"><a class="main-nav__top" href="{nhref}"{AC if news_cur else ""}>{e(nnaam)}</a></li>')
    return (
        '<nav class="main-nav" id="hoofdmenu" aria-label="Hoofdmenu" data-menu>\n'
        '      <ul class="main-nav__list" role="list">\n' + "\n".join(rows) + '\n      </ul>\n'
        f'      <a class="btn btn--primary main-nav__cta" href="index.html#doe-mee">Breng een vraagstuk in {CHEV}</a>\n'
        '    </nav>')


def footer_html():
    over = "".join(f'<li><a href="{items[0][0]}.html">{e(naam)}</a></li>' for _, naam, items in MENU)
    return (f'<nav aria-label="Over EBF"><h2 class="label">Over EBF</h2><ul>{over}</ul></nav>\n'
            '      <nav aria-label="Actueel"><h2 class="label">Actueel</h2><ul><li><a href="nieuws.html#nieuws">Nieuws</a></li><li><a href="nieuws.html#agenda">Agenda</a></li><li><a href="nieuws.html#publicatie">Publicaties</a></li></ul></nav>')


def rubriek_html(pagina):
    cur = rubriek_van(pagina)
    if not cur:
        return ""
    rid, naam, items, _ = cur
    links = "".join(
        f'<li><a href="{pid}.html"{AC if pid == pagina else ""}>{e(titel)}</a></li>'
        for pid, titel, _, _ in items)
    return f'<nav class="rubriek-nav" aria-label="In deze rubriek: {e(naam)}"><ul role="list">{links}</ul></nav>'


def vervang(tekst, naam, nieuw):
    pat = re.compile(rf'(<!-- {naam}:start -->)(.*?)(<!-- {naam}:end -->)', re.S)
    return pat.sub(lambda m: m.group(1) + "\n    " + nieuw + "\n    " + m.group(3), tekst) if pat.search(tekst) else tekst


def stub(pagina):
    """Tijdelijke subpagina: kop, intro en verwijzing naar de bron in het jaarplan."""
    rid, naam, items, (pid, titel, oms, bron) = rubriek_van(pagina)
    t = (ROOT / "economische-opgave.html").read_text(encoding="utf-8")
    head = t.split("<main id=\"inhoud\">")[0]
    foot = "</main>" + t.split("</main>", 1)[1]
    head = re.sub(r'<title>.*?</title>', f'<title>{e(titel)} — Economic Board Fryslân</title>', head)
    head = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + html.escape(oms), head)
    head = re.sub(r'(<meta name="ebf:pagina" content=")[^"]*', lambda m: m.group(1) + pid, head)
    main = f'''<main id="inhoud">

  <!-- KOP -->
  <section class="page-head sub-head" aria-labelledby="pagina-titel">
    <img class="page-head__deco" src="assets/deco/contact.svg?v={V}" alt="" aria-hidden="true" width="1082" height="593">
    <div class="wrap">
      <nav class="breadcrumb" aria-label="Kruimelpad"><a href="index.html">Home</a><span aria-hidden="true">/</span><span>{e(naam)}</span><span aria-hidden="true">/</span><span aria-current="page">{e(titel)}</span></nav>
      <header class="section-head section-head--light" data-reveal>
        <p class="label">{e(naam)}</p>
        <h1 id="pagina-titel">{e(titel)}</h1>
        <p class="lead">{e(oms)}</p>
      </header>
      <!-- rubriek:start -->
    <!-- rubriek:end -->
    </div>
  </section>

  <!-- TIJDELIJK -->
  <section class="section sub-todo">
    <div class="wrap">
      <div class="sub-todo__box" data-reveal>
        <p class="label">Wordt uitgewerkt</p>
        <p>Deze pagina vullen we in de volgende stap met de tekst uit het jaarplan 2027 ({e(bron)}). De opbouw wordt dezelfde als die van <a href="economische-opgave.html">Economische opgave</a>.</p>
      </div>
    </div>
  </section>

'''
    return head + main + foot


def main():
    for rid, naam, items in MENU:
        for pid, *_ in items:
            f = ROOT / f"{pid}.html"
            if not f.exists():
                f.write_text(stub(pid), encoding="utf-8")
                print("aangemaakt (tijdelijk):", f.name)
    for f in sorted(ROOT.glob("*.html")):
        t = f.read_text(encoding="utf-8")
        m = re.search(r'<meta name="ebf:pagina" content="([^"]*)"', t)
        pagina = m.group(1) if m else ""
        n = vervang(t, "menu", menu_html(pagina))
        n = vervang(n, "footer-nav", footer_html())
        n = vervang(n, "rubriek", rubriek_html(pagina))
        if n != t:
            f.write_text(n, encoding="utf-8")
            print("bijgewerkt:", f.name)


if __name__ == "__main__":
    main()
