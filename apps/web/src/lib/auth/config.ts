/** Feature flags derived from env — safe to import anywhere (no secrets exposed). */
export const authConfigured = Boolean(process.env.AUTH_SECRET && process.env.DATABASE_URL);

/**
 * Demo mode: the dashboard renders sample data without sign-in.
 * On by default until auth + database are configured. Set DEMO_MODE=false in production.
 */
export const demoMode = process.env.DEMO_MODE ? process.env.DEMO_MODE === "true" : !authConfigured;

export const enabledProviders = {
  github: Boolean(process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET),
  google: Boolean(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET),
  email: Boolean(process.env.RESEND_API_KEY),
};
