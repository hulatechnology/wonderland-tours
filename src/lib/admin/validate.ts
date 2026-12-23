import type { ContentFile } from "./store";
import settingsTemplate from "@/content/settings.json";
import pagesTemplate from "@/content/pages.json";
import staysTemplate from "@/content/stay.json";

// Checks a save before it goes anywhere, so a mistake can't break the live site's build.
// Also tidies it: trims text, drops empty list items and leaves out optional fields that are blank.
// Returns the tidy data, or throws an Error whose message is shown to the person saving.

type Json = null | boolean | number | string | Json[] | { [k: string]: Json };

class Invalid extends Error {}
const fail = (msg: string): never => {
  throw new Invalid(msg);
};

function isEmpty(v: Json): boolean {
  if (v === null || v === "") return true;
  if (Array.isArray(v)) return v.length === 0;
  if (typeof v === "object") return Object.values(v).every((x) => typeof x !== "string" || x === "");
  return false;
}

// Trim strings, drop blank list items (empty text, or a row with every text box empty)
function tidy(v: Json): Json {
  if (typeof v === "string") return v.trim();
  if (Array.isArray(v)) return v.map(tidy).filter((x) => !isEmpty(x));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tidy(x)]));
  return v;
}

const kind = (v: unknown) => (Array.isArray(v) ? "array" : v === null ? "null" : typeof v);

// The saved data must have the same fields and kinds of value as the file the site was built with
function sameShape(template: unknown, data: unknown, where: string) {
  if (kind(template) !== kind(data)) fail(`Something's wrong with "${where}". Please reload the page and try again.`);
  if (Array.isArray(template) && Array.isArray(data) && template.length) {
    data.forEach((item, i) => sameShape(template[0], item, `${where} ${i + 1}`));
  } else if (template && typeof template === "object" && !Array.isArray(template)) {
    for (const k of Object.keys(template)) {
      // An optional photo focus point only some photos have
      if (k === "position") continue;
      if (!(k in (data as object))) fail(`"${where}" is missing ${k}. Please reload the page and try again.`);
      sameShape((template as Record<string, unknown>)[k], (data as Record<string, unknown>)[k], `${where} ${k}`);
    }
  }
}

const str = (v: unknown) => typeof v === "string";
const strList = (v: unknown) => Array.isArray(v) && v.every(str);
const money = (v: unknown) => typeof v === "number" && Number.isFinite(v) && v > 0 && v < 1_000_000;
const photoPath = (v: unknown) => str(v) && (v === "" || /^\/images\/[\w\-./]+\.(jpe?g|png|webp)$/i.test(v as string));

function checkPhotos(list: unknown, where: string) {
  if (!Array.isArray(list)) fail(`${where}: the photos are missing.`);
  for (const p of list as Record<string, unknown>[]) {
    if (!photoPath(p.src) || !p.src) fail(`${where}: one of the photos is broken. Remove it and add it again.`);
    if (!str(p.alt) || !str(p.place)) fail(`${where}: one of the photos is broken. Remove it and add it again.`);
  }
}

const OPTIONAL_TOUR_LISTS = ["alerts", "extras", "notes"];

function checkTours(data: Json): Json {
  if (!Array.isArray(data) || data.length === 0) fail("There must be at least one tour.");
  const slugs = new Set<string>();
  return (data as Record<string, Json>[]).map((t) => {
    const name = str(t.name) ? (t.name as string) : "";
    const label = name || "A tour";
    if (!name) fail("Every tour needs a name.");
    if (!str(t.slug) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.slug as string)) fail(`${label}: its web address is broken.`);
    if (slugs.has(t.slug as string)) fail(`Two tours have the same web address (${t.slug}).`);
    slugs.add(t.slug as string);
    for (const k of ["tag", "tagline", "intro"]) if (!str(t[k])) fail(`${label}: "${k}" is broken.`);
    if (!photoPath(t.image)) fail(`${label}: the cover photo is broken.`);
    for (const k of ["highlights", "included", "notIncluded", "bring", ...OPTIONAL_TOUR_LISTS]) {
      if (t[k] !== undefined && !strList(t[k])) fail(`${label}: the list "${k}" is broken.`);
    }
    if (!Array.isArray(t.stops)) fail(`${label}: the flow of the day is broken.`);
    for (const s of t.stops as Record<string, Json>[]) if (!str(s.title) || !s.title) fail(`${label}: every stop needs a name.`);
    if (!Array.isArray(t.faqs)) fail(`${label}: the questions are broken.`);
    for (const f of t.faqs as Record<string, Json>[]) {
      if (!f.q || !f.a) fail(`${label}: every question needs both the question and the answer.`);
    }
    checkPhotos(t.gallery, label);

    if (!Array.isArray(t.options) || t.options.length === 0) fail(`${label}: add at least one option with a price (for example "Full Day").`);
    const options = (t.options as Record<string, Json>[]).map((o) => {
      if (!o.label) fail(`${label}: every price option needs a name, like "Full Day".`);
      if (!o.hours) fail(`${label}, ${o.label}: say how long it takes, like "8 to 9 hours".`);
      if (o.fromZAR !== null && !money(o.fromZAR)) fail(`${label}, ${o.label}: the price must be a number, or tick "Price on request".`);
      if (o.familyPrice !== undefined && o.familyPrice !== null && !money(o.familyPrice)) fail(`${label}, ${o.label}: the family price must be a number.`);
      const out: Record<string, Json> = { ...o };
      for (const k of ["start", "priceNote", "familyPrice", "whatAwaits"]) if (out[k] === undefined || isEmpty(out[k])) delete out[k];
      return out;
    });

    const out: Record<string, Json> = { ...t, options };
    for (const k of [...OPTIONAL_TOUR_LISTS, "imagePosition"]) if (out[k] === undefined || isEmpty(out[k])) delete out[k];
    for (const k of ["featured", "hidden", "standardPricing"]) if (!out[k]) delete out[k];
    // "Start date" instead of "Date" on the booking box, as before, when no option has a price
    if (options.every((o) => o.fromZAR === null)) out.priceOnRequest = true;
    else delete out.priceOnRequest;
    return out;
  });
}

function checkSettings(data: Json): Json {
  sameShape(settingsTemplate, data, "Settings");
  const s = data as Record<string, Json>;
  if (!(typeof s.zarPerUsd === "number" && s.zarPerUsd > 1 && s.zarPerUsd < 100)) {
    fail("The exchange rate must be a number of rand per dollar, like 17.7.");
  }
  const digits = String(s.whatsappNumber).replace(/[^\d]/g, "");
  if (digits.length < 9) fail("The WhatsApp number looks too short. Type it like +27 68 956 5342.");
  if (s.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s.email))) fail("The email address doesn't look right.");
  for (const p of s.people as Record<string, Json>[]) {
    if (!p.name || !p.phone) fail("Every contact person needs a name and a phone number.");
  }
  return data;
}

function checkPages(data: Json): Json {
  sameShape(pagesTemplate, data, "Page text");
  const p = data as Record<string, Record<string, Json>>;
  for (const [page, key] of [["home", "heroPhoto"], ["home", "hostsPhoto"], ["about", "heroPhoto"], ["about", "photo"]]) {
    if (!photoPath(p[page][key]) || !p[page][key]) fail(`A photo on the ${page} page is missing.`);
  }
  return data;
}

function checkStay(data: Json): Json {
  sameShape(staysTemplate, data, "Stay page");
  const s = data as Record<string, Json>;
  if (!s.name) fail("The place needs a name.");
  if (!money(s.nightlyZAR)) fail("The price per night must be a number.");
  if (!(typeof s.minNights === "number" && Number.isInteger(s.minNights) && s.minNights >= 1)) fail("The minimum stay must be a whole number of nights.");
  if (!str(s.checkIn) || (s.checkIn as string).length > 40) fail("The check-in time should be short, for example 3pm.");
  if (!str(s.checkOut) || (s.checkOut as string).length > 40) fail("The check-out time should be short, for example 12pm.");
  if (!photoPath(s.heroPhoto) || !s.heroPhoto) fail("The main photo is missing.");
  checkPhotos(s.photos, "Stay page");
  return data;
}

export function validate(file: ContentFile, raw: unknown): unknown {
  const data = tidy(raw as Json);
  switch (file) {
    case "tours":
      return checkTours(data);
    case "settings":
      return checkSettings(data);
    case "pages":
      return checkPages(data);
    case "stay":
      return checkStay(data);
  }
}

export const isInvalid = (e: unknown): e is Error => e instanceof Invalid;
