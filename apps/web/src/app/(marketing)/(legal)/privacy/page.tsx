import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL as L } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How AxionAssist collects, uses and protects personal information, including SMS opt-in data.",
};

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>
        <strong>Effective Date:</strong> {L.effectiveDate}
        <br />
        <strong>Last Updated:</strong> {L.lastUpdated}
      </p>
      <p>
        {L.legalName} operating as <strong>{L.brand}</strong> (&ldquo;{L.brand},&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your privacy and is committed to protecting personal
        information in accordance with Canada&rsquo;s <strong>Personal Information Protection and Electronic Documents Act (PIPEDA)</strong>, Alberta&rsquo;s{" "}
        <strong>Personal Information Protection Act (PIPA)</strong>, and <strong>Canada&rsquo;s Anti-Spam Legislation (CASL)</strong>.
      </p>
      <p>
        This Privacy Policy explains how we collect, use, store, and safeguard personal information when you visit {L.websiteUrl}, use our client portal at {L.portalUrl}, or
        interact with our AI chat, voice, and SMS messaging services.
      </p>

      <h2>1. Information We Collect</h2>
      <p>We may collect the following categories of information when you submit a form, book a demo, sign up for our services, or communicate with us via web chat, email, or SMS:</p>
      <ul>
        <li><strong>Contact Information:</strong> Full name, business name, phone number, email address, and service address.</li>
        <li><strong>Communication &amp; Booking Records:</strong> Messages sent through our website chat widget or SMS, appointment dates/times, service preferences, and customer feedback.</li>
        <li><strong>Account &amp; Billing Information (Business Clients):</strong> Login credentials (securely hashed), subscription status, and billing history processed through our payment provider (<strong>Stripe</strong>). We do not store raw credit card numbers on our servers.</li>
        <li><strong>Technical &amp; Usage Data:</strong> Basic request logs, IP addresses (used for security and rate limiting), browser session tokens, and service diagnostics.</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We use personal information strictly to:</p>
      <ul>
        <li>Respond to inquiries, missed calls, and website chat messages.</li>
        <li>Schedule, confirm, reschedule, and send reminders for appointments.</li>
        <li>Notify customers of waitlist openings and request post-service feedback.</li>
        <li>Provide, maintain, secure, and improve the {L.brand} platform and client support.</li>
        <li>Comply with legal obligations, carrier regulations, and opt-out requests.</li>
      </ul>

      <h2>3. SMS / Mobile Messaging Privacy &amp; Non-Sharing Commitment</h2>
      <p>When you opt in to receive SMS messages from {L.brand} (or from a business using the {L.brand} platform):</p>
      <ul>
        <li>
          <strong>
            No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in
            data and consent; this information will not be shared with any third parties.
          </strong>
        </li>
        <li>
          Information sharing with subcontractors strictly in support of service delivery (such as telecommunications carriers, SMS delivery providers like Twilio, email delivery
          providers, or calendar providers) is permitted solely to deliver the requested service and never for third-party marketing.
        </li>
      </ul>

      <h2>4. Healthcare &amp; Sensitive Information Notice</h2>
      <p>
        {L.brand} is a front-desk scheduling and inquiry platform, not a medical provider or electronic medical record (EMR) system.{" "}
        <strong>Please do not submit health card numbers, medical diagnoses, prescriptions, or other sensitive Personal Health Information (PHI) through website chat or SMS.</strong>
      </p>

      <h2>5. Data Isolation, Security &amp; Retention</h2>
      <ul>
        <li><strong>Multi-Tenant Isolation:</strong> Each business client&rsquo;s data is logically isolated at the database level using PostgreSQL Row-Level Security (RLS).</li>
        <li><strong>Storage Location:</strong> Our servers are hosted by Google Cloud in the United States. Personal information may therefore be stored and processed outside Canada, where it may be subject to the laws of that country, including lawful access by its courts, law enforcement and national security authorities.</li>
        <li><strong>Encryption:</strong> Data is encrypted in transit via HTTPS/TLS, and stored integration credentials are encrypted at rest using AES-256-GCM.</li>
        <li><strong>Retention:</strong> We retain personal information only as long as necessary to deliver our services, maintain booking and opt-out compliance records, or meet legal requirements. Upon request or account termination, personal data is deleted or anonymized in accordance with applicable law.</li>
      </ul>

      <h2>6. Your Privacy Rights &amp; Opting Out</h2>
      <p>You have the right to:</p>
      <ul>
        <li><strong>Opt out of SMS at any time</strong> by replying <strong>STOP</strong>, <strong>UNSUBSCRIBE</strong>, <strong>CANCEL</strong>, <strong>END</strong>, or <strong>QUIT</strong> to any message.</li>
        <li>Request access to, correction of, or deletion of your personal information held by us.</li>
        <li>Withdraw consent for non-essential communications at any time.</li>
      </ul>
      <p>To exercise these rights, contact our Privacy Officer at <a href={`mailto:${L.privacyEmail}`}>{L.privacyEmail}</a>.</p>

      <h2>7. Cookies &amp; Analytics</h2>
      <p>
        We use strictly necessary session cookies (e.g., for authenticated portal sessions on {L.portalUrl.replace("https://", "")}) and local browser storage (to preserve your active
        website chat session). We do not sell personal data to third-party ad networks. See our <Link href="/cookies">Cookie Policy</Link> for details.
      </p>

      <h2>8. Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised &ldquo;Last Updated&rdquo; date.</p>

      <h2>9. Contact Us</h2>
      <p>If you have questions about this Privacy Policy or our data practices, please contact:</p>
      <ul>
        <li><strong>Business Name:</strong> {L.legalName} (operating as {L.brand})</li>
        <li><strong>Address:</strong> {L.address}</li>
        <li><strong>Email:</strong> <a href={`mailto:${L.supportEmail}`}>{L.supportEmail}</a></li>
        <li><strong>Phone:</strong> {L.phone}</li>
      </ul>
    </>
  );
}
