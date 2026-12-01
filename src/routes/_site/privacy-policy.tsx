import { createFileRoute } from "@tanstack/react-router";
import { BusinessContact, LegalDocument, LegalSection } from "@/components/site/legal-document";
import { SITE_NAME } from "@/lib/site";

export const Route = createFileRoute("/_site/privacy-policy")({
  head: () => ({
    meta: [
      { title: `Privacy Policy | ${SITE_NAME}` },
      {
        name: "description",
        content: `How ${SITE_NAME} collects, uses, and protects personal information, including mobile numbers and SMS consent.`,
      },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <LegalDocument
      eyebrow="Privacy"
      title="Privacy Policy"
      lede="Effective date: December 1, 2026. This notice explains what we collect when you contact us or request a cash offer, and how text-message consent is handled."
    >
      <LegalSection title="Who we are">
        <p>
          {SITE_NAME} buys houses directly from owners, with day-to-day work in Brooklyn and Queens.
          This policy covers this website and the text-message programs described in our Terms &
          Conditions.
        </p>
        <BusinessContact />
      </LegalSection>

      <LegalSection title="Information we collect">
        <p>When you use a form on this site, we collect the details you choose to send:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Name, phone number, and email address</li>
          <li>Property address, property type, condition, and any notes you add</li>
          <li>The message you write on the contact form, and your preferred way to be reached</li>
          <li>
            Whether you checked the optional boxes to receive marketing texts or business-update
            texts
          </li>
        </ul>
        <p>
          We do not ask for a Social Security number, bank account, or payment card on these forms.
          If you call or email us, we keep what you tell us so we can respond.
        </p>
      </LegalSection>

      <LegalSection title="How we use it">
        <p>We use this information to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Review a property and prepare or discuss a cash offer</li>
          <li>Reply to a question you sent</li>
          <li>
            Send marketing or promotional text messages only if you opted in to that program
          </li>
          <li>
            Send business updates and appointment reminders by text only if you opted in to that
            program
          </li>
        </ul>
        <p>
          Checking a consent box is optional. You can request an offer or send a message without
          agreeing to texts. Consent to receive texts is not a condition of buying your property or
          of any purchase.
        </p>
      </LegalSection>

      <LegalSection title="Mobile information and SMS consent">
        <p>
          Mobile information and SMS opt-in consent will not be shared with or sold to third parties
          or affiliates for marketing purposes. We do not sell your information, and we do not share
          your phone number or your text-message consent so someone else can market to you.
        </p>
        <p>
          Text STOP to opt out of a program you joined, and text HELP for help. Message frequency
          varies. Message and data rates may apply. See the SMS program section of our Terms &
          Conditions for the rest of the program terms.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>
          We keep form details for as long as we need them to respond, to complete a purchase you
          choose to make, and to keep a record of your text-message consent or opt-out. You can ask
          us to delete a lead that did not become a transaction by contacting us at the phone number
          or email above.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>Questions about this policy or your information:</p>
        <BusinessContact />
      </LegalSection>
    </LegalDocument>
  );
}
