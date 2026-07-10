import { useCustomers } from "../../hooks/useCustomers";
import CustomerCard from "./CustomerCard";

export default function CustomerList() {
  const { data, isLoading } = useCustomers();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (!data?.length) {
    return <p>No customers found.</p>;
  }

  return (
    <div className="space-y-4">
      {data.map((customer: any) => (
        <CustomerCard key={customer.id} customer={customer} />
      ))}
    </div>
  );
}
