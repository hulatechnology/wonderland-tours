import settingsData from "@/content/settings.json";
import type { Settings } from "@/data/types";

const settings = settingsData as Settings;

export const SITE_URL = "https://www.wonderlandtours.co.za";
export const SITE_NAME = "Cape Wonderland Tours";

// The business's Google Business Profile. Linked from the footer, and listed in the structured data
// (layout.tsx) so Google knows the website and the profile are the same business.
export const GOOGLE_PROFILE_URL = "https://share.google/dPI77UzntvLUd6hPo";

// Contact details, edited in the admin. Anything empty is simply not shown.
export const EMAIL = settings.email.trim();


// "+27 68 956 5342" -> "+27689565342", for tel: and WhatsApp links
export function phoneDigits(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  // A local number typed as 068... becomes 2768...
  return digits.startsWith("0") ? `27${digits.slice(1)}` : digits;
}

export const PEOPLE = settings.people
  .filter((p) => p.name.trim() && p.phone.trim())
  .map((p) => ({ ...p, tel: `+${phoneDigits(p.phone)}` }));
