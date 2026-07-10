import AppLayout from "../components/layout/AppLayout";
import OrderList from "../components/orders/OrderList";

export default function Orders() {
  return (
    <AppLayout>
      <h1 className="mb-6 text-3xl font-bold">Orders</h1>

      <OrderList />
    </AppLayout>
  );
}
