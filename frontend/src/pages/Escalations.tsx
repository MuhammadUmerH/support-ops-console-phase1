import AppLayout from "../components/layout/AppLayout";
import EscalationList from "../components/escalations/EscalationList";

export default function Escalations() {
  return (
    <AppLayout>
      <h1 className="mb-6 text-3xl font-bold">Escalations</h1>

      <EscalationList />
    </AppLayout>
  );
}
