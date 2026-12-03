import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, {
  LEGAL_CONTACT_EMAIL,
  type LegalSection,
} from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that apply when you use the Vinimay website and software.",
  alternates: { canonical: "/terms" },
};

const contact = (
  <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>
);

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance",
    body: (
      <p>
        By using Vinimay you agree to these terms. If you use it for a business,
        you confirm that you are authorised to accept them for that business.
        You must be at least 18 years old.
      </p>
    ),
  },
  {
    id: "service",
    title: "The service",
    body: (
      <p>
        Vinimay provides billing, invoicing, accounting, inventory and related
        business tools. Features may differ by plan or region, and we may add,
        change or remove them.
      </p>
    ),
  },
  {
    id: "accounts",
    title: "Your account",
    body: (
      <p>
        Provide accurate information, keep your login details confidential, and
        tell us promptly about any unauthorised use. You are responsible for
        activity under your account, including that of users you add.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>You must not:</p>
        <ul>
          <li>use Vinimay for unlawful or fraudulent activity;</li>
          <li>send spam or other unsolicited or misleading messages;</li>
          <li>upload malicious code or content you have no right to use; or</li>
          <li>
            disrupt the service, bypass its security or access data that is not
            yours.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "your-data",
    title: "Your data",
    body: (
      <p>
        You own the business data you put into Vinimay. You allow us to process
        it to provide and support the service. You are responsible for its
        accuracy, for having permission to share it with us, and for keeping
        copies you need. Our <Link href="/privacy">Privacy Policy</Link>{" "}
        explains how we handle it.
      </p>
    ),
  },
  {
    id: "gmail",
    title: "Gmail and other connected services",
    body: (
      <>
        <p>
          If you connect Gmail, you authorise Vinimay to send invoices, payment
          reminders and test messages from your account. We do not read your
          inbox. You can turn off automatic reminders or disconnect Gmail in
          Settings.
        </p>
        <p>
          You are responsible for the recipients and content of your messages
          and for following anti-spam laws. Google and other third-party
          services have their own terms, and we are not responsible for their
          availability or conduct.
        </p>
      </>
    ),
  },
  {
    id: "tax-compliance",
    title: "Tax and compliance",
    body: (
      <p>
        Vinimay is a software tool and does not provide legal, tax or accounting
        advice. Check invoices, calculations and filings before relying on them.
        You remain responsible for meeting your legal and tax obligations.
      </p>
    ),
  },
  {
    id: "fees",
    title: "Fees",
    body: (
      <p>
        Some features are free and may have usage limits. Where a feature is
        paid, its price and payment terms are shown before you buy.
      </p>
    ),
  },
  {
    id: "ownership",
    title: "Intellectual property",
    body: (
      <p>
        The Vinimay software, design and brand belong to Vinimay or its
        licensors. You receive a limited, non-exclusive, non-transferable right
        to use the service under these terms.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Suspension and termination",
    body: (
      <p>
        You may stop using Vinimay at any time. We may suspend or close an
        account that breaks these terms, creates a security risk or must be
        restricted by law.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Disclaimer and liability",
    body: (
      <p>
        To the extent permitted by law, Vinimay is provided &quot;as is&quot;
        and &quot;as available&quot;, without warranties of uninterrupted or
        error-free operation. We are not liable for indirect or consequential
        loss, including loss of profit, business or data. Nothing in these terms
        limits rights or liability that cannot be limited by law.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: <p>These terms are governed by the laws of India.</p>,
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms and will change the date at the top of this
        page. Continuing to use Vinimay after a change means you accept the
        updated terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: <p>For questions about these terms, email {contact}.</p>,
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      lastUpdated="26 November 2026"
      intro={
        <p>
          These Terms of Service govern your access to and use of Vinimay, our
          cloud billing, GST invoicing, inventory and accounting platform,
          including our website, web application and desktop sync tools. By
          creating an account or using Vinimay, you agree to these terms and our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      }
      sections={sections}
    />
  );
}
