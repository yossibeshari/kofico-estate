import { Link, createFileRoute } from "@tanstack/react-router";
import { BusinessContact, LegalDocument, LegalSection } from "@/components/site/legal-document";
import { SITE_NAME } from "@/lib/site";

export const Route = createFileRoute("/_site/terms")({
  head: () => ({
    meta: [
      { title: `Terms & Conditions | ${SITE_NAME}` },
      {
        name: "description",
        content: `Terms for using the ${SITE_NAME} website, including the optional SMS programs for marketing messages and appointment reminders.`,
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalDocument
      eyebrow="Terms"
      title="Terms & Conditions"
      lede="Effective date: December 1, 2026. These terms cover use of this website and the optional text-message programs."
    >
      <LegalSection title="The website">
        <p>
          {SITE_NAME} publishes this site so owners can ask about a direct cash purchase. Sending a
          form or calling us is a request for a conversation. It does not obligate you to sell, and
          an offer we make is not an appraisal or a listing price. Nothing on this site is legal,
          tax, or brokerage advice.
        </p>
      </LegalSection>

      <LegalSection title="SMS program">
        <p>
          {SITE_NAME} offers two optional text-message programs. You join one only by checking its
          box on a form and submitting that form. You can use the site without joining either
          program.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Marketing and promotional messages: notes about our cash-purchase service and similar
            offers from {SITE_NAME}.
          </li>
          <li>
            Business updates and appointment reminders: messages about a request you started with
            us, including scheduling a call or a visit.
          </li>
        </ul>
        <p>Message frequency varies. Message and data rates may apply.</p>
        <p>
          Text STOP to opt out of messages from that program. Text HELP for help, or contact us at
          the phone number or email below. After you opt out, we may send one confirmation text.
          Opting out of texts does not cancel a purchase you have already agreed to in writing.
        </p>
        <p>
          Carriers are not liable for delayed or undelivered messages. Delivery depends on your
          carrier and your device.
        </p>
        <p>
          We do not sell mobile information or SMS opt-in consent, and we do not share them with
          third parties or affiliates for their marketing. The{" "}
          <Link
            to="/privacy-policy"
            className="font-medium text-ink underline decoration-line underline-offset-4"
          >
            Privacy Policy
          </Link>{" "}
          explains what we collect and how we use it.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>Questions about these terms or the text programs:</p>
        <BusinessContact />
      </LegalSection>
    </LegalDocument>
  );
}
