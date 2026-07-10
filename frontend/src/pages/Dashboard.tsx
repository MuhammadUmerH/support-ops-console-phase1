import AppLayout from "../components/layout/AppLayout";
import StatCard from "../components/dashboard/StatCard";
import { useDashboard } from "../hooks/useDashboard";

export default function Dashboard() {
  const { data, isLoading } = useDashboard();

  if (isLoading) {
    return (
      <AppLayout>
        <div>Loading...</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <h1 className="mb-8 text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-4 gap-6">
        <StatCard title="Orders" value={data?.orders ?? 0} />

        <StatCard title="Customers" value={data?.customers ?? 0} />

        <StatCard title="Conversations" value={data?.conversations ?? 0} />

        <StatCard title="Pending Escalations" value={data?.escalations ?? 0} />
      </div>
    </AppLayout>
  );
}
