import { useOrders } from "../../hooks/useOrders";
import OrderCard from "./OrderCard";

export default function OrderList() {
  const { data, isLoading } = useOrders();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (!data?.length) {
    return <p>No orders found.</p>;
  }

  return (
    <div className="space-y-4">
      {data.map((order: any) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
}
