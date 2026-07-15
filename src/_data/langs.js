// The single source of truth for which languages exist and how each page is
// named. Add a language by dropping a new i18n/<code>.json and one entry here.
const en = require("../i18n/en.json");
const fr = require("../i18n/fr.json");
const ar = require("../i18n/ar.json");

// `permalink` = where the file is written; `url` = the clean, root-relative
// address used in links and hreflang (works from any page depth).
module.exports = [
  { code: "en", dir: "ltr", short: "EN", permalink: "index.html", url: "/", t: en },
  { code: "fr", dir: "ltr", short: "FR", permalink: "fr/index.html", url: "/fr/", t: fr },
  { code: "ar", dir: "rtl", short: "ع", permalink: "ar/index.html", url: "/ar/", t: ar },
];
