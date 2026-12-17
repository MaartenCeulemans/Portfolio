"""Bouwt de statische pagina's uit src/.

    python build.py

- src/layout.html            kop, navigatie, voet
- src/pages/nl/**.html       -> /**.html      (Nederlands)
- src/pages/en/**.html       -> /en/**.html   (Engels)

Elke pagina begint met front matter tussen '---' regels:
    title, description, nav (sleutel uit NAV), alt (url van dezelfde pagina in de andere taal)
De rest van het bestand is de inhoud van <main>.
"""
from pathlib import Path
import html

ROOT = Path(__file__).parent
SRC = ROOT / "src"
SITE_URL = "https://portfolio.mcvisuals.be"

NAV = {
    "nl": [
        ("projecten", "/projecten.html", "Projecten"),
        ("over", "/over-mij.html", "Over mij"),
        ("cv", "/cv.html", "CV"),
        ("contact", "/contact.html", "Contact"),
    ],
    "en": [
        ("projecten", "/en/projects.html", "Projects"),
        ("over", "/en/about.html", "About"),
        ("cv", "/en/cv.html", "CV"),
        ("contact", "/en/contact.html", "Contact"),
    ],
}
STRINGS = {
    "nl": {
        "skip": "Naar de inhoud",
        "nav": "Hoofdmenu",
        "pages": "Pagina's",
        "country": "België",
        "lang_label": "English",
        "footer_cta": "Samen iets<br>maken",
        "socials": "Sociale media en contact",
        "footer_tags": "Development &middot; Webdesign &middot; Fotografie",
        "lang_short": "EN",
        "home": "/",
    },
    "en": {
        "skip": "Skip to content",
        "nav": "Main menu",
        "pages": "Pages",
        "country": "Belgium",
        "lang_label": "Nederlands",
        "footer_cta": "Work<br>together",
        "socials": "Social media and contact",
        "footer_tags": "Development &middot; Web design &middot; Photography",
        "lang_short": "NL",
        "home": "/en/index.html",
    },
}

# Oude adressen blijven werken
REDIRECTS = {
    "portfolio.html": "/projecten.html",
    "about.html": "/over-mij.html",
    "project-detail.html": "/projecten.html",
}


def parse(path: Path):
    text = path.read_text(encoding="utf-8")
    _, head, body = text.split("---", 2)
    meta = {}
    for line in head.strip().splitlines():
        key, _, value = line.partition(":")
        meta[key.strip()] = value.strip()
    return meta, body.strip("\n")


def url_for(lang: str, rel: Path) -> str:
    url = "/" + rel.as_posix()
    if lang == "en":
        url = "/en" + url
    return url.replace("index.html", "")


def render(layout: str, lang: str, rel: Path, meta: dict, body: str) -> str:
    if "data-lightbox" in body:
        body += "\n" + (SRC / f"lightbox.{lang}.html").read_text(encoding="utf-8")
    s = STRINGS[lang]
    alt_lang = "en" if lang == "nl" else "nl"
    active = ' aria-current="page"' if meta.get('nav') == 'home' else ''
    nav_lines = [f'<a class="nav__link" href="{s["home"]}"{active}>Home</a>']
    foot_lines = []
    cta = ""
    for key, href, label in NAV[lang]:
        current = ' aria-current="page"' if meta.get("nav") == key else ""
        foot_lines.append(f'          <li><a href="{href}">{label}</a></li>')
        if key == "contact":
            cta = f'      <a class="nav__cta" href="{href}"{current}>{label}</a>'
        else:
            nav_lines.append(f'      <a class="nav__link" href="{href}"{current}>{label}</a>')
    language = (
        f'      <a class="nav__link nav__lang" href="{meta["alt"]}" hreflang="{alt_lang}" lang="{alt_lang}">'
        f'<span aria-hidden="true">{s["lang_short"]}</span><span class="visually-hidden">{s["lang_label"]}</span></a>'
    )

    values = {
        "lang": lang,
        "alt_lang": alt_lang,
        "title": html.escape(meta["title"]),
        "description": html.escape(meta["description"]),
        "self_url": SITE_URL + url_for(lang, rel),
        "alt_url": SITE_URL + meta["alt"],
        "home_url": s["home"],
        "controls": language + cta,
        "nav": "\n".join(nav_lines),
        "footer_nav": "\n".join(foot_lines),
        "content": body,
    }
    values.update({"t_" + k: v for k, v in s.items()})
    out = layout
    for key, value in values.items():
        out = out.replace("{{" + key + "}}", value)
    if "{{" in out:
        raise ValueError(f"Onvervangen placeholder in {lang}/{rel}")
    return out


def main():
    layout = (SRC / "layout.html").read_text(encoding="utf-8")
    count = 0
    for lang in ("nl", "en"):
        base = SRC / "pages" / lang
        for path in sorted(base.rglob("*.html")):
            rel = path.relative_to(base)
            meta, body = parse(path)
            target = ROOT / rel if lang == "nl" else ROOT / "en" / rel
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(render(layout, lang, rel, meta, body), encoding="utf-8")
            count += 1
    for old, new in REDIRECTS.items():
        (ROOT / old).write_text(
            f'<!DOCTYPE html>\n<html lang="nl"><head><meta charset="UTF-8">'
            f'<meta http-equiv="refresh" content="0; url={new}"><link rel="canonical" href="{SITE_URL}{new}">'
            f'<title>Verhuisd</title></head><body><p>Deze pagina is verhuisd: <a href="{new}">ga verder</a>.</p></body></html>\n',
            encoding="utf-8",
        )
    print(f"{count} pagina's en {len(REDIRECTS)} doorverwijzingen gebouwd.")


if __name__ == "__main__":
    main()
