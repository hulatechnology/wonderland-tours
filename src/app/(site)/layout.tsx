import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { EMAIL, GOOGLE_PROFILE_URL, PEOPLE, SITE_NAME, SITE_URL } from "@/lib/site";

// Tells search engines who runs the site, and that the Google Business Profile is the same business
const business = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/images/site/hero.jpg`,
  telephone: PEOPLE[0]?.tel,
  ...(EMAIL ? { email: EMAIL } : {}),
  address: { "@type": "PostalAddress", addressLocality: "Muizenberg, Cape Town", addressRegion: "Western Cape", addressCountry: "ZA" },
  areaServed: "Western Cape",
  sameAs: [GOOGLE_PROFILE_URL],
};

// The public website. The admin (/admin) has its own layout without the header and footer.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
