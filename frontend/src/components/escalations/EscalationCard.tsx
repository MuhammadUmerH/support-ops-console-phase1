import StatusBadge from "../common/StatusBadge";

interface Props {
  escalation: any;
}

export default function EscalationCard({ escalation }: Props) {
  return (
    <div className="rounded-lg border bg-white p-5 shadow">
      <h2 className="font-semibold">{escalation.conversation.customer.name}</h2>

      <p className="text-gray-600">{escalation.reason}</p>

      <p className="mt-2 text-sm">
        Order: {escalation.conversation.order?.orderNumber ?? "N/A"}
      </p>

      <span className="mt-4 inline-block rounded bg-yellow-100 px-3 py-1 text-sm">
        <StatusBadge status={escalation.status} />
      </span>
    </div>
  );
}
