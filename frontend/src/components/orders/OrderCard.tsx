import StatusBadge from "../common/StatusBadge";

interface Props {
  order: any;
}

export default function OrderCard({ order }: Props) {
  return (
    <div className="rounded-lg border bg-white p-5 shadow">
      <h2 className="text-lg font-bold">{order.orderNumber}</h2>

      <p className="mt-2">Customer: {order.customer?.name}</p>

      <p>Total: ${order.total}</p>

      {/* <span className="mt-4 inline-block rounded bg-blue-100 px-3 py-1 text-sm">
        {order.status}
      </span> */}
      <StatusBadge status={order.status} />
    </div>
  );
}
