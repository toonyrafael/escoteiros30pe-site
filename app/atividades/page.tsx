import { ActivitiesHeader } from "@/components/activitiesHeader";
import { ActivitiesView } from "@/components/activitiesView";
import { BranchStripe } from "@/components/branchStripe";
import { readActivities } from "@/utils/Activities";

export default async function ActivitiesPage() {
  const activities = await readActivities();

  return (
    <main className="w-full flex flex-col pt-28 sm:pt-32 pb-20">
      <BranchStripe />

      <div className="max-w-6xl mx-auto px-6 w-full">
        <ActivitiesHeader />
        <ActivitiesView activities={activities} />
      </div>
    </main>
  );
}
