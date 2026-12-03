import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, {
  LEGAL_CONTACT_EMAIL,
  type LegalSection,
} from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Vinimay collects, uses, stores and shares your information, including data received from Google.",
  alternates: { canonical: "/privacy" },
};

const contact = (
  <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>
);

const sections: LegalSection[] = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <ul>
          <li>
            <strong>Account details:</strong> your name, username, email
            address, phone number and password.
          </li>
          <li>
            <strong>Business records you enter or upload:</strong> company
            profile, tax registration numbers such as GSTIN, bank details,
            customers, vendors, products, invoices, transactions, and attached
            documents or scanned bills.
          </li>
          <li>
            <strong>AI assistant and natural-language inputs:</strong> text
            prompts or descriptions you enter into Vinimay&apos;s AI transaction
            entry or assistant features.
          </li>
          <li>
            <strong>Enquiries and support requests:</strong> the details you
            submit through our forms or send to us.
          </li>
          <li>
            <strong>Technical and usage data:</strong> device and browser
            information, IP address, pages visited and error logs.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    body: (
      <ul>
        <li>To create and secure your account.</li>
        <li>
          To provide billing, accounting, inventory and reporting features,
          including sending invoices and payment reminders you have set up.
        </li>
        <li>
          To extract data from uploaded bills using optical character
          recognition (OCR), parse natural-language entries, suggest transaction
          categories, and answer in-app assistant questions.
        </li>
        <li>
          To send service messages such as one-time passwords and account
          notices.
        </li>
        <li>To answer enquiries, provide support and fix problems.</li>
        <li>
          To protect the service against misuse and to meet legal obligations.
        </li>
      </ul>
    ),
  },
  {
    id: "google-user-data",
    title: "Google user data",
    body: (
      <>
        <p>
          Vinimay connects to your Google Account only when you choose to sign
          in with Google or to connect Gmail.
        </p>

        <h3>Sign in with Google</h3>
        <p>
          We receive your basic profile information, such as your name and email
          address, and use it to identify you and sign you in.
        </p>

        <h3>Connect Gmail</h3>
        <p>When you connect Gmail, we request these permissions:</p>
        <ul>
          <li>
            <strong>Your email address</strong> (<code>openid</code>,{" "}
            <code>email</code>
            ): to show which account is connected and to use it as the sender.
          </li>
          <li>
            <strong>Send email on your behalf</strong> (<code>gmail.send</code>
            ): to send invoices and related attachments to the recipients you
            choose, payment reminders for your invoices, and test messages you
            request.
          </li>
        </ul>
        <p>
          Automatic payment reminders are on by default once Gmail is connected.
          You can turn them off in Settings.
        </p>
        <p>
          Vinimay does <strong>not</strong> read, search, modify or delete the
          email in your mailbox.
        </p>

        <h3>What we store</h3>
        <p>
          We store the connected email address, the connection status, the time
          you accepted the email terms, your reminder preference, and a refresh
          token issued by Google. The refresh token is encrypted before it is
          saved and is used only to send the email described above.
        </p>

        <h3>How we share it</h3>
        <p>
          We do not sell Google user data, use it for advertising, use it to
          assess creditworthiness, or use it to train artificial intelligence
          models. We do not transfer it to others except as needed to provide
          these features, to protect security, or to comply with law. Our staff
          do not read it unless you give permission, or it is necessary for
          security or legal reasons.
        </p>

        <h3>Limited Use</h3>
        <p>
          Vinimay&apos;s use and transfer of information received from Google
          APIs to any other app adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>

        <h3>Disconnecting and deletion</h3>
        <p>
          You can disconnect Gmail in Vinimay&apos;s settings at any time. We
          then delete the stored refresh token and stop sending through your
          account. You can also remove Vinimay&apos;s access from your{" "}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Account permissions
          </a>
          . To have the connected email address and related connection records
          deleted, email us at {contact}.
        </p>
      </>
    ),
  },
  {
    id: "whatsapp-integration",
    title: "WhatsApp integration",
    body: (
      <>
        <p>
          Vinimay lets you optionally connect your WhatsApp account by scanning
          a QR code to send invoices, receipts, account statements, payment
          reminders, and broadcast messages to your customers and vendors.
        </p>

        <h3>What we collect and store</h3>
        <ul>
          <li>
            <strong>Session and connection state:</strong> when you pair a
            device, we store your connected WhatsApp phone number, connection
            status, connection history, and session authentication credentials
            needed to maintain the active link.
          </li>
          <li>
            <strong>Recipient and message details:</strong> recipient phone
            numbers, attached documents (such as invoice PDFs), and message
            content you choose to send through Vinimay.
          </li>
        </ul>
        <p>
          We use this information only to deliver the messages you initiate or
          configure and to display connection status in your account. Vinimay
          does <strong>not</strong> read, monitor, or store your personal
          WhatsApp chats.
        </p>

        <h3>Disconnecting WhatsApp</h3>
        <p>
          You can disconnect WhatsApp at any time from Vinimay&apos;s settings
          or by removing the linked device directly in your WhatsApp mobile app.
          Once disconnected, we deactivate the connection and stop sending
          messages through your WhatsApp account. To request deletion of
          historical connection records, email us at {contact}.
        </p>
      </>
    ),
  },
  {
    id: "ai-and-ocr",
    title: "AI and document scanning (OCR)",
    body: (
      <>
        <p>
          Vinimay includes optional AI and optical character recognition (OCR)
          features such as scanned bill extraction, natural-language transaction
          entry, automated categorization, and the in-app AI assistant.
        </p>
        <ul>
          <li>
            <strong>What is processed:</strong> only the bill/receipt images,
            PDFs, or text prompts you submit to those features, along with
            necessary context to generate or categorize the entry.
          </li>
          <li>
            <strong>How it is processed:</strong> these requests are processed
            using third-party AI and document-scanning services (such as Google
            Gemini and Google Cloud Vision) solely to extract fields, suggest
            categories, or provide workflow guidance.
          </li>
          <li>
            <strong>No AI model training by Vinimay:</strong> Vinimay does{" "}
            <strong>not</strong> sell your business data or use your accounting
            records, uploaded bills, or Google user data to train AI models.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Sharing your information",
    body: (
      <>
        <p>We do not sell your personal information. We share it only:</p>
        <ul>
          <li>
            with service providers that help us run Vinimay, such as hosting,
            database, email and messaging, payment, analytics, document scanning
            and AI assistant providers, to the extent needed to provide those
            services;
          </li>
          <li>
            with people you authorise, such as users you add to your account and
            the recipients of invoices and messages you send;
          </li>
          <li>
            when required by law or to protect rights, safety and security; and
          </li>
          <li>as part of a merger, acquisition or sale of the business.</li>
        </ul>
        <p>
          The restrictions in <a href="#google-user-data">Google user data</a>{" "}
          apply to information received from Google, even where this section is
          broader.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies, analytics and security checks",
    body: (
      <>
        <p>
          We use cookies and browser storage to keep you signed in and remember
          preferences such as your region. We use Google Analytics to understand
          how the website is used, and we may use a location lookup service to
          show the version of the site for your country. You can block or delete
          cookies in your browser, although some features may then stop working.
        </p>
        <p>
          Our login and signup pages use Google reCAPTCHA to protect against
          spam, bots and automated abuse. Use of reCAPTCHA is subject to the{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Privacy Policy
          </a>{" "}
          and{" "}
          <a
            href="https://policies.google.com/terms"
            target="_blank"
            rel="noopener noreferrer"
          >
            Terms of Service
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "security-retention",
    title: "Security and retention",
    body: (
      <>
        <p>
          We use reasonable technical and organisational measures to protect
          your information. No method of storage or transmission is completely
          secure.
        </p>
        <p>
          We keep your account and business records while your account is
          active. If you request account deletion, we delete or anonymise your
          personal data from active systems within 30 days and purge encrypted
          backups within 90 days, except where longer retention is required to
          resolve disputes or meet legal, tax and accounting obligations.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <p>
        You may ask to access, correct or delete your personal information, or
        withdraw consent you have given. Email {contact}. We may need to verify
        your identity, and some records may have to be kept where the law
        requires it.
      </p>
    ),
  },
  {
    id: "age-requirement",
    title: "Age requirement",
    body: (
      <p>
        Vinimay is intended for business use by individuals aged 18 and older.
        We do not knowingly collect personal information from anyone under 18.
        If you believe a minor has provided us with personal data, please
        contact us at {contact} so we can delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy. We will change the date at the top of this
        page, and will tell you about significant changes. We will ask for your
        consent before using Google user data in a new way.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        For questions about this policy or your information, email {contact}.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="26 November 2026"
      intro={
        <p>
          This policy explains how Vinimay, billing and accounting software for
          businesses, handles information when you use our website and
          application. It should be read with our{" "}
          <Link href="/terms" className="font-medium text-[#555ACF] underline">
            Terms of Service
          </Link>
          .
        </p>
      }
      sections={sections}
    />
  );
}
