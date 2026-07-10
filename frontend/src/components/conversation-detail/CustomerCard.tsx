interface CustomerCardProps {
  customer?: {
    name: string;
    email: string;
    phone?: string | null;
  };
}

export default function CustomerCard({ customer }: CustomerCardProps) {
  return (
    <div className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Customer</h2>

      {customer ? (
        <div className="space-y-2">
          <p>
            <span className="font-medium">Name:</span> {customer.name}
          </p>

          <p>
            <span className="font-medium">Email:</span> {customer.email}
          </p>

          <p>
            <span className="font-medium">Phone:</span>{" "}
            {customer.phone ?? "N/A"}
          </p>
        </div>
      ) : (
        <p className="text-gray-500">No customer information.</p>
      )}
    </div>
  );
}
