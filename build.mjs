// Writes the texts into the pages, so search engines and AI agents can read them without JavaScript.
//   node build.mjs        (after any change to a page, a text, config.js, app.js or styles.css)
// French pages are the ones in this folder (edit those); ar/ and en/ are generated from them: never edit them by hand.
// Also writes sitemap.xml, robots.txt, llms.txt, the structured data and the ?v= numbers.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import vm from "node:vm";

const SITE = "https://vpsms.ayadseghiri.dev/";
const PAGES = { "index.html": "meta", "download.html": "dl", "help.html": "help", "about.html": "about", "privacy.html": "priv" };
const LANGS = ["fr", "ar", "en"];
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const write = (f, s) => writeFileSync(new URL(f, import.meta.url), s);

const ctx = vm.createContext({ window: {} });
for (const f of ["config.js", "i18n.js", "i18n-pages.js"]) vm.runInContext(read(f), ctx);
const CFG = ctx.window.SITE_CONFIG, I18N = ctx.window.I18N, D = CFG.downloads;
for (const l of LANGS) for (const k of Object.keys(I18N.en)) if (!I18N[l][k]) throw new Error(`missing text: ${l} ${k}`);

const t = (l, k, v = {}) => {
  if (!I18N[l][k]) throw new Error(`unknown text: ${k}`);
  return I18N[l][k].replace(/\{(\w+)\}/g, (m, n) => ({ product: CFG.productName, days: CFG.trialDays, ...v })[n] ?? m);
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const url = (l, f) => SITE + (l === "fr" ? "" : l + "/") + (f === "index.html" ? "" : f);
const wa = (l, k) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(t(l, k))}`;
const must = (s, re, to) => { if (!re.test(s)) throw new Error(`not found: ${re}`); return s.replace(re, to); };
const ver = (f) => createHash("sha256").update(read(f)).digest("hex").slice(0, 8);
const key = (p, what) => (p === "meta" ? "meta." + (what === "meta" ? "title" : what) : `${p}.${what}`);

function structured(l, file, p) {
  const person = { "@type": "Person", "@id": SITE + "#author", name: "Ayad Seghiri", url: "https://ayadseghiri.dev/" };
  const app = {
    "@type": "SoftwareApplication", "@id": SITE + "#app", name: CFG.productName, url: url(l, "index.html"),
    description: t(l, "meta.desc"), applicationCategory: "BusinessApplication",
    operatingSystem: "Windows 7, Windows 8, Windows 10, Windows 11, Linux", softwareVersion: D.version, datePublished: D.date,
    inLanguage: LANGS, image: `${SITE}og-${l}.jpg`, downloadUrl: url(l, "download.html"), author: { "@id": person["@id"] },
    featureList: [1, 2, 3, 4, 5].map((i) => t(l, `price.f${i}`)),
    offers: {
      "@type": "Offer", price: CFG.pricing.month, priceCurrency: "DZD", url: url(l, "index.html") + "#pricing", description: t(l, "price.more"),
      priceSpecification: { "@type": "UnitPriceSpecification", price: CFG.pricing.month, priceCurrency: "DZD", unitCode: "MON", billingIncrement: 1 },
    },
  };
  const page = { "@type": p === "about" ? "AboutPage" : "WebPage", url: url(l, file), name: t(l, key(p, "meta")), description: t(l, key(p, "desc")),
    inLanguage: l, isPartOf: { "@type": "WebSite", "@id": SITE + "#site", name: CFG.productName, url: SITE }, about: { "@id": app["@id"] } };
  const graph = [page, app, person];
  const ids = file === "index.html" ? [1, 2, 3, 4, 5, 6].map((i) => `faq.${i}`)
    : file === "help.html" ? Object.keys(I18N.en).filter((k) => /^help\..+\.q$/.test(k)).map((k) => k.slice(0, -2)) : [];
  if (ids.length) graph.push({ "@type": "FAQPage", "@id": url(l, file) + "#questions", inLanguage: l,
    mainEntity: ids.map((k) => ({ "@type": "Question", name: t(l, k + ".q"), acceptedAnswer: { "@type": "Answer", text: t(l, k + ".a") } })) });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

function head(l, file, p) {
  const title = esc(t(l, key(p, "meta"))), desc = esc(t(l, key(p, "desc")));
  return `<!-- seo: written by build.mjs -->
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url(l, file)}">
${LANGS.map((x) => `<link rel="alternate" hreflang="${x}" href="${url(x, file)}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${url("fr", file)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${CFG.productName}">
<meta property="og:url" content="${url(l, file)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:locale" content="${{ fr: "fr_FR", ar: "ar_AR", en: "en_US" }[l]}">
<meta property="og:image" content="${SITE}og-${l}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${structured(l, file, p)}</script>
<!-- /seo -->`;
}

for (const [file, p] of Object.entries(PAGES)) {
  const src = read(file);
  for (const l of LANGS) {
    let s = must(src, /<!-- seo[\s\S]*?<!-- \/seo -->/, () => head(l, file, p));
    s = must(s, /<html lang="\w+" dir="\w+"/, `<html lang="${l}" dir="${l === "ar" ? "rtl" : "ltr"}"`);
    s = s.replace(/(<(\w+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)[^<]*(?=<\/\2>)/g, (m, open, tag, k) => open + esc(t(l, k)));
    s = s.replace(/<[^>]*\sdata-i18n-attr="(\S+?):(\S+?)"[^>]*>/g, (tag, a, k) => tag.replace(new RegExp(` ${a}="[^"]*"`), "").replace(/>$/, ` ${a}="${esc(t(l, k))}">`));
    // language links
    s = s.replace(/<a data-lang="(\w+)"[^>]*>/g, (m, x) => {
      const up = l === "fr" ? "" : "../", f = file === "index.html" ? "" : file;
      return `<a data-lang="${x}" lang="${x}" hreflang="${x}" href="${x === l ? f || "./" : (up + (x === "fr" ? "" : x + "/") + f) || "./"}"${x === l ? ' aria-current="true"' : ""}>`;
    });
    // links and numbers that app.js also fills in
    s = s.replace(/(data-wa="(hello|download)" href=")[^"]*"/g, (m, a, k) => `${a}${esc(wa(l, "wa." + k))}"`);
    const money = String(CFG.pricing.month).replace(/\B(?=(\d{3})+$)/g, "\u00A0") + "\u00A0" + t(l, "price.currency");
    s = s.replace(/(id="price-month">)[^<]*/, `$1${money}`);
    s = s.replace(/<li data-file="(\w+)">[\s\S]*?<\/li>/g, (row, k) => {
      const f = D.files[k];
      if (!f) return row;
      return row.replace(/(class="btn outline"(?: aria-label="[^"]*")? href=")[^"]*/, `$1${D.base}${f.name}`)
        .replace(/(class="dl-size">)[^<]*/, `$1${t(l, "dl.mb", { n: Math.round(f.size / 1e6) })}`)
        .replace(/(class="dl-name">)[^<]*/, `$1${f.name}`).replace(/(class="dl-sha">)[^<]*/, `$1${f.sha256}`);
    });
    if (D.files.windows) s = s.replace(/(class="btn light dl-main" href=")[^"]*/, `$1${D.base}${D.files.windows.name}`);
    // files shared by the three languages
    s = s.replace(/(href|src)="(?:\.\.\/)?((?:styles\.css|config\.js|lang\.js|i18n\.js|i18n-pages\.js|app\.js|icon\.svg|favicon\.ico|fonts\/[^"?]+))(?:\?v=\w+)?"/g,
      (m, a, f) => `${a}="${l === "fr" ? "" : "../"}${f}${/\.(css|js)$/.test(f) ? "?v=" + ver(f) : ""}"`);
    if (l !== "fr") mkdirSync(new URL(l, import.meta.url), { recursive: true });
    write(l === "fr" ? file : `${l}/${file}`, s);
  }
}

write("robots.txt", `# Search engines and AI agents are welcome.\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.keys(PAGES).flatMap((f) => LANGS.map((l) => `  <url><loc>${url(l, f)}</loc>${LANGS.map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${url(x, f)}"/>`).join("")}</url>`)).join("\n")}
</urlset>
`);

const T = (k, v) => t("en", k, v), year = CFG.pricing.month * 12 * (1 - CFG.pricing.discount / 100);
const qa = (k) => `### ${T(k + ".q")}\n\n${T(k + ".a")}\n`;
write("llms.txt", `# ${CFG.productName}

> ${T("meta.desc")}

- Type: desktop program with a background service, for Windows 7 to 11 (32 and 64-bit) and Linux x86_64
- Languages: Arabic, French, English
- Price: ${CFG.pricing.month} DZD per month; ${year} DZD for 12 months (${CFG.pricing.discount}% off). SMS and calls are charged by the customer's own mobile operator.
- Free trial: ${CFG.trialDays} days, every feature, no payment and no account
- Current version: ${D.version} (${D.date})
- Needs: a USB GSM modem and a SIM card; automated calls need a modem with voice support
- Connects to: Enacta Soft (vehicle inspection software, read only), Excel and CSV files, SQL databases over ODBC
- Developer: Ayad Seghiri, Khenchela, Algeria (https://ayadseghiri.dev/)
- Contact: WhatsApp +${CFG.whatsapp}, ayadseghiri@gmail.com

## Pages

${Object.entries(PAGES).map(([f, p]) => `- [${T(key(p, "meta"))}](${url("en", f)}): ${T(key(p, "desc"))}`).join("\n")}
- Also in [French](${SITE}) and [Arabic](${url("ar", "index.html")})

## Downloads

${Object.entries(D.files).map(([k, f]) => `- [${T(`dl.${k}.t`)}](${D.base}${f.name}): ${T(`dl.${k}.d`)}`).join("\n")}

## Questions

${[1, 2, 3, 4, 5, 6].map((i) => qa(`faq.${i}`)).join("\n")}
${Object.keys(I18N.en).filter((k) => /^help\..+\.q$/.test(k)).map((k) => qa(k.slice(0, -2))).join("\n")}`);
console.log(`${Object.keys(PAGES).length * LANGS.length} pages, robots.txt, sitemap.xml, llms.txt`);
