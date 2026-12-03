import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, {
  LEGAL_CONTACT_EMAIL,
  type LegalSection,
} from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Security & Data Protection | Vinimay",
  description:
    "How Vinimay protects your business, GST, and accounting data with encryption, secure cloud backups, and role-based access controls.",
  alternates: { canonical: "/security" },
};

const contact = (
  <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>
);

const sections: LegalSection[] = [
  {
    id: "encryption",
    title: "Encryption in transit and at rest",
    body: (
      <p>
        All traffic between your browser or device and Vinimay servers is
        encrypted using HTTPS (TLS). Your business records, invoices, and
        account credentials are stored securely with encryption at rest.
      </p>
    ),
  },
  {
    id: "cloud-backups",
    title: "Automated cloud backups",
    body: (
      <p>
        Your invoices, ledgers, inventory, and party balances are backed up
        automatically on secure cloud infrastructure so your financial records
        remain safe even if your local device is lost or replaced.
      </p>
    ),
  },
  {
    id: "access-control",
    title: "Role-based access control",
    body: (
      <ul>
        <li>
          <strong>Multi-user permissions:</strong> Create separate logins for
          staff, cashiers, and Chartered Accountants with role-based access.
        </li>
        <li>
          <strong>Account isolation:</strong> Each business workspace is
          logically isolated so your data is accessible only to authorised users
          in your organisation.
        </li>
      </ul>
    ),
  },
  {
    id: "authentication",
    title: "Account & login security",
    body: (
      <p>
        Passwords are never stored in plain text. We use industry-standard
        hashing and secure session tokens to protect your account against
        unauthorised access.
      </p>
    ),
  },
  {
    id: "data-ownership",
    title: "Your data stays yours",
    body: (
      <p>
        You retain full ownership of all business, GST, and accounting data you
        enter into Vinimay. We never sell your data to third parties. For full
        details on how we handle data, see our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: "report-issue",
    title: "Reporting a security issue",
    body: (
      <p>
        If you discover a potential vulnerability or have a security concern,
        please email us immediately at {contact} so our engineering team can
        investigate and respond promptly.
      </p>
    ),
  },
];

export default function SecurityPage() {
  return (
    <LegalPage
      title="Security & Data Protection"
      lastUpdated="December 2026"
      intro={
        <p>
          Vinimay is built to keep your GST, billing, inventory, and accounting
          records safe, private, and available whenever you need them.
        </p>
      }
      sections={sections}
    />
  );
}
