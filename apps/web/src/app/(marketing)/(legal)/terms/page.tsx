import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL as L } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms of Service & SMS Terms",
  description: "Terms of Service for AxionAssist, including SMS / text messaging terms and how to opt out.",
};

export default function TermsPage() {
  return (
    <>
      <h1>Terms of Service &amp; SMS Messaging Terms</h1>
      <p>
        <strong>Effective Date:</strong> {L.effectiveDate}
        <br />
        <strong>Last Updated:</strong> {L.lastUpdated}
      </p>
      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the website {L.websiteUrl}, the client portal {L.portalUrl}, and the AI front-desk, chat,
        scheduling, and SMS messaging services (collectively, the &ldquo;Services&rdquo;) provided by <strong>{L.legalName}</strong> operating as <strong>{L.brand}</strong>{" "}
        (&ldquo;{L.brand},&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). By accessing or using our Services, you agree to these Terms.
      </p>

      <h2 id="sms">Section A: SMS / Text Messaging Terms &amp; Conditions</h2>
      <ol>
        <li>
          <strong>Program Description:</strong> By opting in to SMS communications with {L.brand} (via web form, website chat, missed-call inquiry, or booking request), you agree to
          receive conversational and transactional text messages, which may include:
          <ul>
            <li>Responses to missed phone calls and service inquiries</li>
            <li>Appointment booking confirmations and 24-hour appointment reminders</li>
            <li>Waitlist opening notifications</li>
            <li>Post-appointment customer experience and review requests</li>
            <li>Customer support and account notifications</li>
          </ul>
        </li>
        <li>
          <strong>Opt-In &amp; Consent:</strong> You opt in by checking the SMS consent box on our website forms, initiating a text conversation, requesting an SMS appointment
          confirmation/follow-up, or calling a number with missed-call text-back enabled. Consent to receive SMS messages is not a condition of purchasing any goods or services.
        </li>
        <li>
          <strong>Message Frequency:</strong> Message frequency varies depending on your inquiries, appointments, and interactions (typically 1–5 messages per inquiry or appointment).
        </li>
        <li>
          <strong>Message &amp; Data Rates:</strong> <strong>Message and data rates may apply</strong> depending on your mobile carrier plan. Check with your wireless provider for details.
        </li>
        <li>
          <strong>How to Opt Out (Cancel):</strong> You can cancel SMS messages at any time. Simply reply <strong>STOP</strong>, <strong>UNSUBSCRIBE</strong>, <strong>CANCEL</strong>,{" "}
          <strong>END</strong>, or <strong>QUIT</strong> to any message you receive from us. After you send <strong>STOP</strong>, we will send one final SMS message confirming that you
          have been unsubscribed, and you will no longer receive SMS messages from that number. If you wish to rejoin later, simply opt in again or text <strong>START</strong>.
        </li>
        <li>
          <strong>How to Get Help:</strong> If you are experiencing issues with the messaging program, reply <strong>HELP</strong> for assistance, or contact us directly at{" "}
          <a href={`mailto:${L.supportEmail}`}>{L.supportEmail}</a> or {L.phone}.
        </li>
        <li>
          <strong>Quiet Hours &amp; CASL Compliance:</strong> Non-urgent automated follow-ups (such as post-appointment review requests) are strictly limited to local Quiet Hours (
          <strong>9:00 AM – 8:00 PM</strong> in the business&rsquo;s local time zone) and respect all Canadian Anti-Spam Legislation (CASL) opt-out requests immediately.
        </li>
        <li>
          <strong>Carrier Disclaimer:</strong> Mobile carriers (including Rogers, Bell, Telus, Freedom Mobile, AT&amp;T, Verizon, T-Mobile, and others) are{" "}
          <strong>not liable for delayed or undelivered messages</strong>.
        </li>
        <li>
          <strong>Privacy:</strong> Your privacy is important to us. Please review our <Link href="/privacy">Privacy Policy</Link> for details on how we handle your mobile number and
          opt-in data.
        </li>
        <li>
          <strong>Age Requirement:</strong> You must be at least 18 years old (or the age of majority in your province/territory) to use our Services or opt in to SMS messaging.
        </li>
      </ol>

      <h2>Section B: Platform &amp; SaaS Terms for Business Clients</h2>
      <ol>
        <li>
          <strong>Services &amp; Account Responsibilities:</strong> {L.brand} provides modular AI front-desk agents (Website Chat &amp; Booking, Missed-Call Text-Back, Review Booster,
          and No-Show/Waitlist Automation) for local service businesses. Business clients are responsible for the accuracy of the pricing, policies, hours, and FAQs they provide for
          their knowledge base, and for maintaining valid connections to third-party accounts (such as Google Calendar or Cal.com).
        </li>
        <li>
          <strong>Subscriptions, Billing &amp; Cancellation:</strong>
          <ul>
            <li>Subscriptions are billed monthly or annually in Canadian Dollars (CAD) via <strong>Stripe</strong>.</li>
            <li>
              Clients may manage payment methods, download invoices, or <strong>cancel their subscription at any time</strong> through the self-serve Stripe Billing Portal inside{" "}
              {L.portalUrl}.
            </li>
            <li>Cancellations take effect at the end of the current billing period. One-time onboarding/setup fees are non-refundable once onboarding work has commenced.</li>
          </ul>
        </li>
        <li>
          <strong>Acceptable Use &amp; Prohibited Messaging Content:</strong> Clients using {L.brand} must comply with all applicable Canadian and US telecommunications laws (CASL, TCPA,
          CTIA guidelines) and carrier policies. Clients are strictly prohibited from using the Services for:
          <ul>
            <li>Unsolicited bulk spam or purchased/scraped contact lists without valid consent.</li>
            <li>Illegal, fraudulent, deceptive, abusive, or harassing content.</li>
            <li>Carrier-prohibited content categories (including adult/explicit content, hate speech, firearms, illegal drugs, cannabis/CBD promotions where restricted by carriers, phishing, or high-risk financial scams).</li>
            <li>Collecting or transmitting regulated Personal Health Information (PHI) or credit card numbers over SMS or chat.</li>
          </ul>
          {L.brand} reserves the right to suspend or terminate any account that violates carrier compliance or acceptable use rules.
        </li>
        <li>
          <strong>AI Output &amp; Service Availability:</strong> While {L.brand} uses strict guardrails and tenant-scoped knowledge retrieval to prevent inaccurate responses,
          AI-generated replies are automated tools designed to assist front-desk operations. Clients remain responsible for reviewing escalated inquiries and confirming final service
          agreements with their end customers. We strive for high uptime but do not guarantee uninterrupted, error-free service, particularly where dependent on third-party providers
          (Twilio, Google, Stripe, LLM providers).
        </li>
        <li>
          <strong>Intellectual Property:</strong> {L.brand} retains all rights to its platform software, chat widget code, prompts, and branding. Business clients retain full ownership
          of their business content, knowledge base materials, and customer records.
        </li>
        <li>
          <strong>Limitation of Liability:</strong> To the maximum extent permitted by applicable law, {L.brand}&rsquo;s total liability for any claim arising out of or relating to these
          Terms or the Services is limited to the total fees paid by the client to {L.brand} in the <strong>three (3) months</strong> immediately preceding the event giving rise to the
          claim. In no event shall {L.brand} be liable for indirect, incidental, consequential, or lost-profit damages.
        </li>
        <li>
          <strong>Governing Law &amp; Jurisdiction:</strong> These Terms are governed by and construed in accordance with the laws of the <strong>Province of Alberta</strong> and the
          federal laws of <strong>Canada</strong> applicable therein, without regard to conflict-of-law principles. Any disputes shall be resolved in the courts of{" "}
          <strong>Calgary, Alberta, Canada</strong>.
        </li>
        <li>
          <strong>Changes to These Terms:</strong> We may update these Terms from time to time by posting the revised version at {L.websiteUrl}/terms. Continued use of the Services after
          changes are posted constitutes acceptance of the updated Terms.
        </li>
        <li>
          <strong>Contact Information:</strong> For support, legal notices, or questions regarding these Terms:
          <ul>
            <li><strong>Company:</strong> {L.legalName} (operating as {L.brand})</li>
            <li><strong>Address:</strong> {L.address}</li>
            <li><strong>Email:</strong> <a href={`mailto:${L.supportEmail}`}>{L.supportEmail}</a></li>
            <li><strong>Phone:</strong> {L.phone}</li>
          </ul>
        </li>
      </ol>
    </>
  );
}
