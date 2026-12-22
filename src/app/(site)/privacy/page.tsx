import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Cape Wonderland Tours",
  description: "How Cape Wonderland Tours collects, uses and protects your personal information, in line with POPIA.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="22 December 2026"
      intro={
        <>
          Cape Wonderland Tours is run by Andre and Alyson Steenkamp from Muizenberg, Cape Town. This policy explains what personal
          information we collect when you enquire about or book a tour or a stay with us, what we use it for, and your rights under
          South Africa&apos;s Protection of Personal Information Act (POPIA).
        </>
      }
      sections={[
        {
          heading: "Who is responsible for your information",
          paras: [
            "Andre and Alyson Steenkamp, trading as Cape Wonderland Tours, are responsible for your personal information and act as the information officer for POPIA purposes. Our contact details are at the end of this page.",
          ],
        },
        {
          heading: "What we collect",
          paras: ["This website has no sign-up and no forms. We only receive personal information when you contact us yourself, by WhatsApp, phone or email. Depending on your booking, this may include:"],
          list: [
            "your name, phone number and email address",
            "the tour or stay you are interested in, your dates and the number of adults and children in your group",
            "where we should collect you and drop you off",
            "anything you choose to tell us so we can look after you on the day, such as dietary needs, mobility needs or medical conditions",
            "payment confirmations (we do not see or store your card details)",
          ],
        },
        {
          heading: "How we use it",
          list: [
            "to answer your questions and send you a quote",
            "to arrange and confirm your booking, pickup and any activities on the day",
            "to book activities and entrance tickets with other businesses on your behalf, such as boat trips, game drives and wine tastings",
            "to keep the financial records the law requires",
          ],
          paras: ["We do not sell your information, and we do not send you marketing messages unless you ask us to."],
        },
        {
          heading: "Who we share it with",
          paras: [
            "We share only what is needed to run your tour or stay: for example, your name and group size with a boat operator, game reserve or wine estate you will be visiting. We may also have to share information where the law requires it.",
            "If you contact us on WhatsApp, your messages are handled by WhatsApp under its own privacy policy.",
          ],
        },
        {
          heading: "This website",
          paras: [
            "This website does not use advertising or tracking cookies and does not run analytics. Like all websites, our hosting provider (Vercel) keeps standard technical logs, such as IP addresses and the pages requested, to keep the site running and secure. Links to other websites, such as Google Maps or WhatsApp, are covered by those websites' own policies.",
          ],
        },
        {
          heading: "How long we keep it",
          paras: [
            "We keep booking details for as long as we need them to deliver your tour or stay and to meet our tax and accounting obligations, and then delete them.",
          ],
        },
        {
          heading: "How we protect it",
          paras: [
            "We keep your information on our own password-protected phones and accounts, and only the two of us have access to it. Information about your health or mobility is used only to keep you safe and comfortable on the day.",
          ],
        },
        {
          heading: "Your rights",
          paras: ["Under POPIA you have the right to:"],
          list: [
            "ask what personal information we hold about you",
            "ask us to correct or delete it",
            "object to us using it",
            "complain to the Information Regulator of South Africa (inforeg.org.za) if you are unhappy with how we have handled it",
          ],
        },
        {
          heading: "Changes to this policy",
          paras: ["We may update this policy from time to time. The date at the top shows when it was last changed."],
        },
      ]}
    />
  );
}
