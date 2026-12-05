"use client";

import { usePathname } from "next/navigation";
import { getTourBySlug } from "@/data/tours";
import { GENERAL_ENQUIRY_MESSAGE, tourEnquiryMessage, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/TourBooking";
import SectionTag from "@/components/SectionTag";

// Floating WhatsApp button on every page. On a tour page the message names that tour.
export default function WhatsAppFab() {
  const pathname = usePathname();
  const slug = pathname.startsWith("/tours/") ? pathname.split("/")[2] : undefined;
  const tour = slug ? getTourBySlug(slug) : undefined;
  const message = tour ? tourEnquiryMessage(tour.name) : GENERAL_ENQUIRY_MESSAGE;

  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`fixed right-4 z-40 ${tour ? "bottom-24 lg:bottom-5" : "bottom-5"} flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105`}
    >
      <WhatsAppIcon size={28} />
      <SectionTag n="5.3" mode="corner" className="-left-4 -top-3" />
    </a>
  );
}
