interface Props {
  customer: any;
}

export default function CustomerCard({ customer }: Props) {
  return (
    <div className="rounded-lg border bg-white p-5 shadow">
      <h2 className="text-lg font-bold">{customer.name}</h2>

      <p className="mt-2 text-gray-600">{customer.email}</p>

      <p className="mt-2">Orders: {customer.orders?.length ?? 0}</p>
    </div>
  );
}
