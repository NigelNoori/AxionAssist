import "server-only";
import { Resend } from "resend";

const FROM = process.env.EMAIL_FROM ?? "Oculon Studio <hello@oculonstudio.com>";

/** Sends an email through Resend. No-ops (and logs) when RESEND_API_KEY isn't set. */
export async function sendEmail(opts: { to: string | string[]; subject: string; html: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info(`[email:dev] to=${opts.to} subject="${opts.subject}"`);
    return { ok: true, skipped: true };
  }
  const resend = new Resend(key);
  const { error } = await resend.emails.send({ from: FROM, ...opts });
  if (error) {
    console.error("[email] send failed", error);
    return { ok: false };
  }
  return { ok: true };
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
