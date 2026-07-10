interface OrderCardProps {
  order?: {
    orderNumber: string;
    status: string;
    total: number;
  } | null;
}

export default function OrderCard({ order }: OrderCardProps) {
  return (
    <div className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Order</h2>

      {order ? (
        <div className="space-y-2">
          <p>
            <span className="font-medium">Order:</span> {order.orderNumber}
          </p>

          <p>
            <span className="font-medium">Status:</span> {order.status}
          </p>

          <p>
            <span className="font-medium">Total:</span> ${order.total}
          </p>
        </div>
      ) : (
        <p className="text-gray-500">No order attached.</p>
      )}
    </div>
  );
}
