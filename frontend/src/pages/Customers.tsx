import AppLayout from "../components/layout/AppLayout";
import CustomerList from "../components/customers/CustomerList";

export default function Customers() {
  return (
    <AppLayout>
      <h1 className="mb-6 text-3xl font-bold">Customers</h1>

      <CustomerList />
    </AppLayout>
  );
}
