/**
 * Business details used on /privacy and /terms (and anywhere else they are needed).
 * TODO(content): replace every [PLACEHOLDER] with your registered details.
 * They must match your Twilio Business Profile for Toll-Free Verification.
 */
export const LEGAL = {
  brand: "AxionAssist",
  legalName: "[LEGAL BUSINESS NAME]",
  address: "[STREET ADDRESS, CALGARY, AB, POSTAL CODE, CANADA]",
  supportEmail: "support@oculonstudio.com",
  privacyEmail: "privacy@oculonstudio.com",
  phone: "[TOLL-FREE OR BUSINESS PHONE NUMBER]",
  websiteUrl: "https://oculonstudio.com",
  portalUrl: "https://app.oculonstudio.com",
  effectiveDate: "[INSERT EFFECTIVE DATE]",
  lastUpdated: "[INSERT DATE]",
} as const;

/** Exact SMS opt-in wording for website forms (Toll-Free Verification). */
export const SMS_CONSENT_TEXT =
  "By checking this box, I agree to receive SMS text messages from AxionAssist regarding my inquiry, appointment confirmations, reminders, waitlist updates, and customer support. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help.";

/** Short notice shown in the website chat when someone shares a phone number. */
export const CHAT_SMS_NOTICE =
  "By sharing your phone number, you agree to receive appointment & support SMS messages. Msg & data rates may apply. Reply STOP to opt out.";
