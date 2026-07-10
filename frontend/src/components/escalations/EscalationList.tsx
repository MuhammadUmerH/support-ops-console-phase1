import { useNavigate } from "react-router-dom";
import { useEscalations } from "../../hooks/useEscalations";

export default function EscalationList() {
  const { data, isLoading } = useEscalations();

  const navigate = useNavigate();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="space-y-4">
      {data?.map((item: any) => (
        <div
          key={item.id}
          onClick={() => navigate(`/escalations/${item.id}`)}
          className="cursor-pointer rounded-lg border bg-white p-4 shadow transition hover:border-blue-500 hover:shadow-lg"
        >
          <h2 className="text-lg font-semibold">
            {item.conversation.customer.name}
          </h2>

          <p className="mt-2 text-gray-600">{item.reason}</p>

          <div className="mt-3 flex items-center justify-between">
            <span
              className={`rounded px-2 py-1 text-sm font-medium ${
                item.status === "PENDING"
                  ? "bg-yellow-100 text-yellow-700"
                  : item.status === "APPROVED"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
              }`}
            >
              {item.status}
            </span>

            <span className="text-sm text-gray-500">
              {item.conversation.order.orderNumber}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
