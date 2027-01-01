# vpSMS marketing website

Static files. **After any change, run `node build.mjs`** (Node 18 or newer, nothing to install): it writes the texts into the French pages, generates `ar/` and `en/`, and refreshes `sitemap.xml`, `robots.txt`, `llms.txt`, the structured data and the `?v=` numbers. Edit the French pages and the text files, never `ar/`, `en/` or the block between `seo` comments. Preview with `python3 -m http.server`, or upload the folder to any web host (Netlify, GitHub Pages, cPanel, nginx).

* **Fill in before publishing:** `config.js` (WhatsApp number, downloads, prices, product name).
* **Download page:** `download.html`, served at `/download`. It suggests the file for the visitor's system and lists them all. For a new version, change only `downloads` in `config.js`; with no files, the visitor is pointed to WhatsApp.
* **Sharing pictures:** `og-fr.jpg`, `og-ar.jpg`, `og-en.jpg` (1200 × 630), shown when a link is shared.
* **Languages:** `i18n.js` holds the texts. French is at `/`, Arabic at `/ar/`, English at `/en/`, each with its own address for search engines. A visitor to a French page is sent to the language they chose before, or to Arabic when the browser is in Arabic.
* **Other pages:** `help.html`, `about.html` (with contact) and `privacy.html` (privacy and terms); their texts are in `i18n-pages.js`, loaded after `i18n.js`. When the program starts or stops sending some information, or the terms change, update the privacy text and its date (`priv.date`).
* **Font:** Readex Pro (SIL Open Font License, `fonts/OFL.txt`), subset to Latin + Arabic as WOFF2.
* The hero demo cycles through the industries; it stops when the visitor uses the switcher or pause button, and stays still for visitors who ask for reduced motion.
* **Address:** https://vpsms.ayadseghiri.dev/ (GitHub Pages; the `CNAME` file holds the name, do not delete it). `404.html` and `500.html` use paths from the root (`/styles.css`) because they can appear at any address. If the site moves, also change `SITE` in `build.mjs`.
