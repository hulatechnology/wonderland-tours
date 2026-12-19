import settingsData from "@/content/settings.json";
import type { Settings } from "@/data/types";
import { phoneDigits } from "@/lib/site";

// WhatsApp number that receives bookings, edited in the admin. Links need it as digits only: 27689565342.
export const WHATSAPP_NUMBER = phoneDigits((settingsData as Settings).whatsappNumber);

export function waLink(message: string, number: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_ENQUIRY_MESSAGE =
  "Hi Cape Wonderland Tours! I'd like to find out more about your tours.";

export function tourEnquiryMessage(tourName: string): string {
  return `Hi Cape Wonderland Tours! I'm interested in the ${tourName}. Could you tell me more?`;
}

export interface BookingDetails {
  tourName: string;
  optionLabel: string;
  date: string; // yyyy-mm-dd from the date picker
  adults: number;
  children: number;
  pickup: string;
  name: string;
}

// "2026-01-16" -> "Saturday 16 January 2027". Parsed as a local date so it never shifts a day.
export function formatLongDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

export function bookingMessage(b: BookingDetails): string {
  const guests = [plural(b.adults, "adult", "adults")];
  if (b.children > 0) guests.push(plural(b.children, "child under 13", "children under 13"));

  return [
    "Hi Cape Wonderland Tours! I'd like to book a tour.",
    "",
    `Tour: ${b.tourName} (${b.optionLabel})`,
    `Date: ${formatLongDate(b.date)}`,
    `Guests: ${guests.join(", ")}`,
    `Pickup: ${b.pickup.trim() || "To be confirmed"}`,
    `Name: ${b.name.trim()}`,
    "",
    "Is this date available?",
  ].join("\n");
}
