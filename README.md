# vpSMS marketing website

Static files, no build step. Open `index.html` locally or upload the folder to any web host (Netlify, GitHub Pages, cPanel, nginx).

* **Fill in before publishing:** `config.js` (WhatsApp number, download links, prices, product name). An empty price shows "Ask for the price"; missing download links are hidden and the visitor is pointed to WhatsApp.
* **Languages:** `i18n.js` holds the Arabic, French and English text. The language comes from `?lang=ar|fr|en`, then the visitor's last choice, then the browser language (default French). Arabic switches the page to right-to-left.
* **Font:** Readex Pro (SIL Open Font License, `fonts/OFL.txt`), subset to Latin + Arabic as WOFF2.
* The hero demo cycles through the industries; it stops when the visitor uses the switcher or pause button, and stays still for visitors who ask for reduced motion.
* **Address:** https://vpsms.ayadseghiri.dev/ (GitHub Pages; the `CNAME` file holds the name, do not delete it). `404.html` and `500.html` use paths from the root (`/styles.css`) because they can appear at any address. If the site moves, also change the `canonical` and `og:url` lines in `index.html`.
