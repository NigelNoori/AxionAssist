"use client";

import { useEffect } from "react";
import { currentLang } from "@/lib/i18n/config";

/**
 * Translates the page into French or Farsi in the browser.
 *
 * The English text the app renders is the dictionary key. After React has hydrated, every
 * text node and user-facing attribute is swapped for its translation, and a MutationObserver
 * keeps doing that as the page changes (menus, modals, tabs, form messages). Text that isn't in
 * the dictionary (for example a customer's own message) stays as it is.
 *
 * Mark anything that must never be translated with translate="no" (e.g. the language names).
 */

type Dict = {
  t: Record<string, string>;
  p: [string, string][];
  d: {
    months: Record<string, string>;
    days: Record<string, string>;
    words: Record<string, string>;
    am: string;
    pm: string;
    time24: boolean;
    dayFirst: boolean;
    /** Optional native digits 0–9 for dates/times built at runtime (Farsi). */
    digits?: string;
  };
};

const ATTRS = ["placeholder", "aria-label", "title", "alt"] as const;
const SKIP = "script,style,code,pre,textarea,[translate='no'],.notranslate,[contenteditable='true']";
const norm = (s: string) => s.replace(/\s+/g, " ").trim();
const INLINE = new Set(["STRONG", "EM", "B", "I", "A", "BR", "SPAN", "CODE", "SMALL", "ABBR", "KBD"]);

/**
 * A "mixed" element is text with simple inline tags, e.g. <p>Read our <a>privacy policy</a>.</p>.
 * Its key keeps the tags as numbered markers so word order can change:  "Read our <1>privacy policy</1>."
 * (the number is the child's position among the element's children). Must match scripts used to collect text.
 */
export function mixedKey(el: Element): string | null {
  let hasEl = false;
  let hasText = false;
  let textNodes = 0;
  let out = "";
  const kids = el.childNodes;
  for (let i = 0; i < kids.length; i++) {
    const c = kids[i];
    if (c.nodeType === Node.TEXT_NODE) {
      out += c.nodeValue;
      if (c.nodeValue?.trim()) {
        hasText = true;
        textNodes++;
      }
    } else if (c.nodeType === Node.ELEMENT_NODE) {
      const e = c as Element;
      if (!INLINE.has(e.tagName) || e.children.length) return null;
      hasEl = true;
      out += e.tagName === "BR" ? `<${i}/>` : `<${i}>${e.textContent ?? ""}</${i}>`;
    } else if (c.nodeType !== Node.COMMENT_NODE) return null;
  }
  // Plain text split over several nodes ("Welcome back, " + name) counts too.
  if (!hasText || (!hasEl && textNodes < 2)) return null;
  return norm(out);
}

function makeTranslate(dict: Dict) {
  const patterns = dict.p.map(([re, tpl]) => [new RegExp(`^${re}$`), tpl] as const);
  const { months, days, words, am, pm, time24, dayFirst, digits } = dict.d;
  const nativeDigits = (x: string) => (digits ? x.replace(/\d/g, (d) => digits[Number(d)]) : x);
  const dateWords = { ...months, ...days, ...words };
  const time = (h: string, m: string, ap: string) => {
    let hh = Number(h) % 12;
    if (ap.toLowerCase() === "pm") hh += 12;
    if (time24) return `${hh} h ${m ?? "00"}`;
    return `${h}:${m ?? "00"} ${ap.toLowerCase() === "pm" ? pm : am}`;
  };

  // Dates and times built at runtime: "Fri, Dec 4 · 9:00 am", "Nov 2026", "Today 12:40 pm" …
  const dateish = (k: string): string | null => {
    const words2 = k.match(/[A-Za-z]+/g) ?? [];
    if (!words2.length) return null;
    if (!words2.every((w) => w in dateWords || /^(am|pm)$/i.test(w))) return null;
    if (!words2.some((w) => w in months || w in days || /^(am|pm)$/i.test(w))) return null;
    let out = k.replace(/\b(\d{1,2})(?::(\d{2}))?\s?(am|pm)\b/gi, (_, h, m, ap) => time(h, m, ap));
    if (dayFirst) out = out.replace(/\b([A-Z][a-z]+) (\d{1,2})\b(,?)/g, (all, mo, d) => (mo in months ? `${d} ${mo}` : all));
    out = out.replace(/\b[A-Za-z]+\b/g, (w) => dateWords[w] ?? w);
    return nativeDigits(out);
  };

  const one = (k: string): string | null => {
    const hit = dict.t[k];
    if (hit !== undefined) return hit;
    for (const [re, tpl] of patterns) {
      const m = k.match(re);
      if (m) return tpl.replace(/\{(t?)(\d)\}/g, (_, t, i) => (t ? (one(m[Number(i)]) ?? m[Number(i)]) : m[Number(i)]));
    }
    const d = dateish(k);
    if (d !== null) return d;
    // "Client · Agent name" — translate each part on its own.
    if (k.includes(" · ")) {
      const parts = k.split(" · ");
      const out = parts.map((p) => one(p));
      if (out.some((x) => x !== null)) return parts.map((p, i) => out[i] ?? p).join(" · ");
    }
    return null;
  };

  return (raw: string): string | null => {
    const k = norm(raw);
    if (!k || !/[A-Za-z]/.test(k)) return null;
    const v = one(k);
    if (v === null || v === k) return null;
    const lead = raw.match(/^\s*/)?.[0] ?? "";
    const trail = raw.match(/\s*$/)?.[0] ?? "";
    return lead + v + trail;
  };
}

export function Translator() {
  useEffect(() => {
    const lang = currentLang();
    const root = document.documentElement;
    if (lang === "en") {
      root.classList.remove("i18n-pending");
      return;
    }
    let observer: MutationObserver | null = null;
    let cancelled = false;

    (lang === "fr" ? import("@/i18n/fr.json") : import("@/i18n/fa.json"))
      .then((mod) => {
        if (cancelled) return;
        const t = makeTranslate((mod.default ?? mod) as unknown as Dict);
        const written = new WeakMap<Node, string>();
        const skipped = (el: Element | null) => !!el?.closest(SKIP);

        // Farsi: Latin-only text (a phone number, a name) inside an inline element keeps left-to-right
        // order, so "(403) 555-0100" doesn't come out as "555-0100 (403)".
        const isolate = (n: Text) => {
          if (lang !== "fa") return;
          const p = n.parentElement;
          if (!p || p.childNodes.length !== 1 || /[\u0600-\u06FF]/.test(n.nodeValue ?? "")) return;
          if (!/[0-9A-Za-z]/.test(n.nodeValue ?? "")) return;
          const display = getComputedStyle(p).display;
          if (display.startsWith("inline") || p.classList.contains("truncate")) p.classList.add("bidi-isolate");
        };
        const textNode = (n: Text) => {
          if (written.get(n) === n.nodeValue || skipped(n.parentElement)) return;
          const v = t(n.nodeValue ?? "");
          if (v !== null) {
            n.nodeValue = v;
            written.set(n, v);
          } else isolate(n);
        };
        const attrs = (el: Element) => {
          if (el.closest("[translate='no'],.notranslate")) return;
          for (const a of ATTRS) {
            const cur = el.getAttribute(a);
            if (!cur) continue;
            const key = `${a}`;
            if ((el as unknown as Record<string, string>)[`__i18n_${key}`] === cur) continue;
            const v = t(cur);
            if (v !== null) {
              el.setAttribute(a, v);
              (el as unknown as Record<string, string>)[`__i18n_${key}`] = v;
            }
          }
        };
        // Rewrite a mixed element in place: reuse its own text nodes and inline elements (never remove
        // nodes React owns), only changing their text and order.
        const mixed = (el: Element): boolean => {
          if (written.get(el) === el.textContent) return true;
          const key = mixedKey(el);
          if (!key) return false;
          const v = t(key);
          if (v === null || /^\s*$/.test(v)) return false;
          const kids = Array.from(el.childNodes);
          const texts = kids.filter((k) => k.nodeType === Node.TEXT_NODE) as Text[];
          const parts = v.split(/(<\d+\/>|<\d+>[\s\S]*?<\/\d+>)/).filter((x) => x !== "");
          let ti = 0;
          const order: Node[] = [];
          for (const part of parts) {
            const m = part.match(/^<(\d+)(?:\/>|>([\s\S]*?)<\/\d+>)$/);
            if (m) {
              const node = kids[Number(m[1])] as Element | undefined;
              if (!node) continue;
              if (m[2] !== undefined && node.firstChild) node.firstChild.nodeValue = m[2];
              order.push(node);
            } else {
              const tn = texts[ti++] ?? document.createTextNode("");
              tn.nodeValue = part;
              order.push(tn);
            }
          }
          for (; ti < texts.length; ti++) texts[ti].nodeValue = "";
          for (const n of order) el.appendChild(n);
          written.set(el, el.textContent ?? "");
          return true;
        };

        const walk = (node: Node) => {
          if (node.nodeType === Node.TEXT_NODE) return textNode(node as Text);
          if (node.nodeType !== Node.ELEMENT_NODE) return;
          const el = node as Element;
          if (skipped(el)) return;
          attrs(el);
          if (mixed(el)) return;
          const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
            acceptNode: (n) => {
              if (n.nodeType === Node.ELEMENT_NODE) {
                const e = n as Element;
                attrs(e);
                if (e.matches(SKIP)) return NodeFilter.FILTER_REJECT;
                return mixed(e) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
              }
              return NodeFilter.FILTER_ACCEPT;
            },
          });
          let n: Node | null;
          while ((n = w.nextNode())) textNode(n as Text);
        };
        const title = () => {
          const v = t(document.title);
          if (v !== null) document.title = v;
        };

        walk(document.body);
        title();
        root.classList.remove("i18n-pending");

        observer = new MutationObserver((list) => {
          for (const m of list) {
            if (m.type === "characterData") {
              const parent = (m.target as Text).parentElement;
              if (!(parent && mixed(parent)) && !(parent?.parentElement && mixed(parent.parentElement))) textNode(m.target as Text);
            }
            else if (m.type === "attributes") attrs(m.target as Element);
            else m.addedNodes.forEach(walk);
            if (m.target.nodeName === "TITLE" || m.target.parentNode?.nodeName === "TITLE") title();
          }
        });
        observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] });
      })
      .catch(() => root.classList.remove("i18n-pending"));

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, []);
  return null;
}
