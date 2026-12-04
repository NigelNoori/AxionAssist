export const metadata = { title: { default: "Admin", template: "%s · Oculon Admin" }, robots: { index: false, follow: false } };

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
