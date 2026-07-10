interface Props {
  status: string;
}

export default function StatusBadge({ status }: Props) {
  let classes = "inline-flex rounded-full px-3 py-1 text-xs font-semibold";

  switch (status) {
    case "DELIVERED":
    case "APPROVED":
      classes += " bg-green-100 text-green-700";
      break;

    case "PAID":
    case "SHIPPED":
      classes += " bg-blue-100 text-blue-700";
      break;

    case "PENDING":
      classes += " bg-yellow-100 text-yellow-700";
      break;

    case "REJECTED":
    case "CANCELLED":
      classes += " bg-red-100 text-red-700";
      break;

    default:
      classes += " bg-gray-100 text-gray-700";
  }

  return <span className={classes}>{status}</span>;
}
