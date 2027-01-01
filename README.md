# vpSMS marketing website

Static files, no build step. Open `index.html` locally or upload the folder to any web host (Netlify, GitHub Pages, cPanel, nginx).

* **Fill in before publishing:** `config.js` (WhatsApp number, downloads, prices, product name).
* **Download page:** `download.html`, served at `/download`. It suggests the file for the visitor's system and lists them all. For a new version, change only `downloads` in `config.js`; with no files, the visitor is pointed to WhatsApp.
* **After changing** `styles.css`, `app.js`, `config.js` or an `i18n` file, raise the `?v=` number in every page, so returning visitors do not get the old file.
* **Languages:** `i18n.js` holds the Arabic, French and English text. The language comes from `?lang=ar|fr|en`, then the visitor's last choice, then the browser language (default French). Arabic switches the page to right-to-left.
* **Other pages:** `help.html`, `about.html` (with contact) and `privacy.html` (privacy and terms); their texts are in `i18n-pages.js`, loaded after `i18n.js`. When the program starts or stops sending some information, or the terms change, update the privacy text and its date (`priv.date`).
* **Font:** Readex Pro (SIL Open Font License, `fonts/OFL.txt`), subset to Latin + Arabic as WOFF2.
* The hero demo cycles through the industries; it stops when the visitor uses the switcher or pause button, and stays still for visitors who ask for reduced motion.
* **Address:** https://vpsms.ayadseghiri.dev/ (GitHub Pages; the `CNAME` file holds the name, do not delete it). `404.html` and `500.html` use paths from the root (`/styles.css`) because they can appear at any address. If the site moves, also change the `canonical` and `og:url` lines in `index.html`.
