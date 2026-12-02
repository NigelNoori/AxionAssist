import { PageHeader } from "@/components/dashboard/ui";
import { BusinessInfoForm } from "@/components/client/BusinessInfoForm";
import { BUSINESS_INFO } from "@/lib/demo-data";

export const metadata = { title: "Business info" };

export default function BusinessInfoPage() {
  return (
    <>
      <PageHeader title="Business info" description="Your AI assistants and website use this to answer customers. Keep it up to date — changes apply right away." />
      <BusinessInfoForm initial={BUSINESS_INFO} />
    </>
  );
}
