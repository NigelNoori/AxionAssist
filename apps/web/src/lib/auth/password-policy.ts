/** Rules for a new password. Shared by client and server so the form can explain them. */
export const PASSWORD_RULES = "At least 12 characters, with at least one letter and one number.";

export function checkNewPassword(pw: string, ctx: { email?: string | null; current?: string } = {}): string | null {
  if (pw.length < 12) return "Use at least 12 characters.";
  if (pw.length > 200) return "That password is too long.";
  if (!/[A-Za-z]/.test(pw) || !/\d/.test(pw)) return "Use at least one letter and one number.";
  if (/^(.)\1+$/.test(pw)) return "Choose a less predictable password.";
  const local = ctx.email?.split("@")[0]?.toLowerCase();
  if (local && local.length >= 4 && pw.toLowerCase().includes(local)) return "Don’t include your email name in your password.";
  if (ctx.current && pw === ctx.current) return "Choose a password you haven’t used here before.";
  return null;
}

/** Readable temporary password, e.g. "Kp7q-Wn3x-Rt9m-Hb2c" (no 0/O/1/l). */
export function makeTempPassword() {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const chars = Array.from(bytes, (b) => a[b % a.length]);
  // guarantee a digit in each group so it passes the policy
  return [0, 1, 2, 3].map((g) => chars.slice(g * 4, g * 4 + 3).join("") + "23456789"[bytes[g * 4 + 3] % 8]).join("-");
}
