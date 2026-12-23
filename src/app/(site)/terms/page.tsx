import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { PRICING_RULES, USD_NOTE } from "@/lib/price";
import { stay } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms and Conditions | Cape Wonderland Tours",
  description: "Booking, payment, cancellation and safety terms for tours and stays with Cape Wonderland Tours, Cape Town.",
  alternates: { canonical: "/terms" },
};

const link = "font-medium text-brand-dark underline underline-offset-4";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      updated="22 December 2026"
      intro={
        <>
          These terms apply to all tours and stays booked with Cape Wonderland Tours, run by Andre and Alyson Steenkamp from Muizenberg,
          Cape Town (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By confirming a booking with us, you agree to them.
        </>
      }
      sections={[
        {
          heading: "Bookings",
          list: [
            "You can book by WhatsApp, phone or email. A booking is confirmed only once we have confirmed the date, price and pickup to you in writing (by WhatsApp or email).",
            "Group tours and private tours depend on availability. Please book as early as you can, especially in the December holidays and in whale season.",
            "Please tell us when you book about any children in your group, and about any dietary, mobility or medical needs, so we can plan the day properly.",
          ],
        },
        {
          heading: "Prices",
          list: [
            ...PRICING_RULES,
            USD_NOTE,
            "The price you are quoted in writing when you book is the price you pay.",
          ],
        },
        {
          heading: "What the price covers",
          paras: [
            <>
              Each{" "}
              <Link href="/tours" className={link}>
                tour page
              </Link>{" "}
              lists what is included and what is not. Unless the tour page or your quote says otherwise, the price does not cover
              entrance fees, extra wine tastings, activities booked with other businesses (such as boat trips, cage dives, game drives
              and Robben Island tickets), accommodation on multi-day tours, personal spending, tips or travel insurance.
            </>,
          ],
        },
        {
          heading: "Payment",
          paras: [
            "How and when to pay, including any deposit, is confirmed in writing with your booking. Unless we agree otherwise, the full amount is due before your tour or stay starts.",
          ],
        },
        {
          heading: "If you cancel or change your booking",
          list: [
            "Please let us know as early as possible by WhatsApp, phone or email.",
            "Cancellation and refund terms are confirmed in writing with your booking.",
            "Activities and tickets booked with other businesses (boat trips, cage dives, game reserves, accommodation) follow those businesses' own cancellation rules. Money already paid to them on your behalf may not be refundable.",
            "If you are not ready at the agreed pickup time, the tour may be shortened, and a no-show is treated as a cancellation on the day.",
          ],
        },
        {
          heading: "If we need to change or cancel",
          list: [
            "Weather, sea conditions, road closures and wildlife can change the day. If the cable car is closed, a boat trip is called off or a road is closed, we will change the order of the day or offer an alternative stop.",
            "If we have to cancel your tour ourselves, we will offer you another date or refund what you paid us.",
          ],
        },
        {
          heading: `Staying at ${stay.name}`,
          list: [
            [
              `The minimum stay is ${stay.minNights} ${stay.minNights === 1 ? "night" : "nights"}.`,
              stay.checkIn.trim() && `Check-in is from ${stay.checkIn.trim()}.`,
              stay.checkOut.trim() && `Check-out is by ${stay.checkOut.trim()}.`,
              "The house rules are sent to you with your booking confirmation.",
            ]
              .filter(Boolean)
              .join(" "),
            "The studio is self-catering. The outdoor space is shared with your hosts.",
            "Guests are responsible for any damage caused during their stay, beyond normal wear and tear.",
          ],
        },
        {
          heading: "Safety and responsibility",
          list: [
            "Please follow your guide's instructions at all times, especially around wildlife, on cliffs and on boats.",
            "Children must be supervised by an adult in their group throughout the tour.",
            "Some stops involve walking on uneven paths and stairs. Please tell us about any mobility needs before the day.",
            "We take reasonable care to keep you safe, but we are not responsible for loss, injury or delay caused by things outside our control, or by other businesses you visit on the tour. We recommend travel insurance that covers cancellation, medical costs and the activities you plan to do.",
            "Please look after your own belongings. We are not responsible for items lost or left behind, though we will always do our best to return them.",
          ],
        },
        {
          heading: "Photos on this website",
          paras: [
            "Photos show the places, wildlife and activities you can expect on each tour. Wildlife sightings and weather cannot be guaranteed.",
          ],
        },
        {
          heading: "Privacy",
          paras: [
            <>
              How we handle your personal information is explained in our{" "}
              <Link href="/privacy" className={link}>
                Privacy Policy
              </Link>
              .
            </>,
          ],
        },
        {
          heading: "Law",
          paras: ["These terms are governed by the laws of the Republic of South Africa."],
        },
      ]}
    />
  );
}
