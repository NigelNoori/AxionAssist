/** Alert preferences a client can switch on/off in Settings. */
export const NOTIFICATIONS = [
  { key: "emergencyText", label: "Text me when a caller has an emergency", default: true },
  { key: "bookingText", label: "Text me for every new booking", default: false },
  { key: "leadEmail", label: "Email me new leads right away", default: true },
  { key: "reviewEmail", label: "Email me new Google reviews", default: true },
  { key: "dailySummary", label: "Daily summary email (7 am)", default: true },
  { key: "monthlyReport", label: "Monthly results report", default: true },
] as const;
export const NOTIFICATION_KEYS = NOTIFICATIONS.map((n) => n.key);
