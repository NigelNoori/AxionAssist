// Site languages. English is the source text; French and Farsi are applied in the browser
// by components/i18n/Translator.tsx from the dictionaries in src/i18n/*.json.
// The page address stays the same in every language; the choice is remembered in a cookie.

export const LANGS = [
  { code: "en", label: "English", short: "EN", htmlLang: "en-CA", dir: "ltr" },
  { code: "fr", label: "Français", short: "FR", htmlLang: "fr-CA", dir: "ltr" },
  { code: "fa", label: "فارسی", short: "فا", htmlLang: "fa", dir: "rtl" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];
export const LANG_COOKIE = "axion_lang";

/** Runs in <head> before paint: sets lang/dir and hides the page until it's translated. */
export const langInitScript = `(function(){try{
var m=document.cookie.match(/(?:^|; )${LANG_COOKIE}=(en|fr|fa)/);
var l=m?m[1]:(localStorage.getItem("${LANG_COOKIE}")||"en");
if(l!=="fr"&&l!=="fa")return;
var d=document.documentElement;
d.lang=l==="fr"?"fr-CA":"fa";d.dir=l==="fa"?"rtl":"ltr";
d.classList.add("i18n-pending");
setTimeout(function(){d.classList.remove("i18n-pending")},3000);
}catch(e){}})();`;

export function currentLang(): Lang {
  if (typeof document === "undefined") return "en";
  const l = document.documentElement.lang;
  return l.startsWith("fr") ? "fr" : l === "fa" ? "fa" : "en";
}

export function setLang(code: Lang) {
  const year = 60 * 60 * 24 * 365;
  try {
    document.cookie = `${LANG_COOKIE}=${code}; path=/; max-age=${year}; samesite=lax`;
  } catch {}
  try {
    localStorage.setItem(LANG_COOKIE, code);
  } catch {}
  location.reload();
}
