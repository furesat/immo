# DACHMA Advisory – statischer Klon

Statischer Spiegel von https://dachma-advisory.com/ (DE/FR/EN, 87 Seiten).
Alle Links, Assets, Schriften und CSS/JS sind relativ. Lokal ansehen:

    cd immo && python3 -m http.server 8000

Hinweise
- Das Kontaktformular ist statisch: kein PHP-Versand (kein Backend).
- Der Link zu dubai.dachma-advisory.com bleibt extern.
- wp-json-/oEmbed-/Feed-Links wurden entfernt.

## Cloudflare Pages
- Framework preset: None
- Build command: (leer)
- Build output directory: `/`
- Production branch: `main`
`_headers` (Caching/Security) und `404.html` werden von Pages automatisch genutzt.
