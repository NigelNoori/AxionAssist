import { PageHeader, Panel, StatCard } from "@/components/dashboard/ui";
import { ReviewsView } from "@/components/client/ReviewsView";
import { REVIEW_STATS, REVIEWS } from "@/lib/demo-data";

export const metadata = { title: "Reviews" };

export default function ReviewsPage() {
  return (
    <>
      <PageHeader title="Google reviews" description="Your rating, new reviews, and ready-to-post replies. Review requests go out automatically after each job." />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Average rating" value={`${REVIEW_STATS.rating} ★`} />
        <StatCard label="Total reviews" value={String(REVIEW_STATS.total)} delta={`+${REVIEW_STATS.newThisMonth} this month`} />
        <StatCard label="Requests sent (30d)" value={String(REVIEW_STATS.requestsSent)} />
        <StatCard label="Customers who left a review" value={REVIEW_STATS.responseRate} />
      </div>
      <Panel title="Recent reviews" padded={false}>
        <div className="p-5"><ReviewsView reviews={REVIEWS} /></div>
      </Panel>
    </>
  );
}
